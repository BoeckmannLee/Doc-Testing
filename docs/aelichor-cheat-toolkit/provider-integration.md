---
sidebar_label: "Provider integration"
---

# Provider Integration

The toolkit separates networking from project data. Providers describe fields
and actions for project integrations through the public C++/Blueprint API.
This version exposes no generic provider console commands or provider editor
page. The stock menu contains Attributes, Inventory, and Utilities.
`Aelichor.ToggleGamePause` retains its fixed route to the built-in GamePause
provider. Custom provider UI or command entry points require project integration.

## Option A: reflection provider component

Add `UCheatReflectionProviderComponent` to an actor that exists on the authority.

Configure:

- **Provider Id:** stable and unique, for example `ProjectDebug`.
- **Target Component Name:** optional component on the owner.
- **Exposed Properties:** property paths such as `SpawnSettings.MaxEnemies`.
- **Exposed Actions:** function names with no parameters or one `FVector` parameter.

In editor builds, properties can also opt in through metadata:

```cpp
UPROPERTY(EditAnywhere, meta=(SparkCheat, ClampMin="0", ClampMax="500"))
int32 MaximumEnemies = 100;
```

Use `SparkCheatReadOnly` to display a property without allowing mutation.

Editor metadata is stripped from non-editor game builds. For packaged Development games,
configure `ExposedProperties` and `ExposedActions` explicitly on the component. These serialized
definitions remain available without editor metadata; omitted labels fall back to property names.

## Option B: custom provider

Implement `ICheatProvider` on an actor, component, or subsystem and register it with `UCheatProviderRegistrySubsystem`.

```cpp
UCLASS(ClassGroup=(Debug), meta=(BlueprintSpawnableComponent))
class UExampleCheatProviderComponent
    : public UActorComponent
    , public ICheatProvider
{
    GENERATED_BODY()

public:
    virtual FName GetCheatProviderId_Implementation() const override
    {
        return TEXT("ExampleSpawner");
    }

    virtual void BuildCheatFields_Implementation(
        TArray<FCheatFieldEntry>& OutFields) const override
    {
        FCheatFieldEntry& Field = OutFields.AddDefaulted_GetRef();
        Field.ProviderId = TEXT("ExampleSpawner");
        Field.FieldId = TEXT("Budget");
        Field.Category = TEXT("Spawner");
        Field.Label = TEXT("Budget");
        Field.ValueType = ECheatValueType::Float;
        Field.SerializedValue = LexToString(Budget);
        Field.bHasMin = true;
        Field.MinValue = 0.0;
        Field.bHasMax = true;
        Field.MaxValue = 10000.0;
    }

    virtual bool SetCheatField_Implementation(
        FName FieldId,
        const FString& SerializedValue,
        FString& OutMessage) override
    {
        if (FieldId != TEXT("Budget") ||
            !LexTryParseString(Budget, *SerializedValue))
        {
            OutMessage = TEXT("Invalid budget value.");
            return false;
        }

        Budget = FMath::Clamp(Budget, 0.0f, 10000.0f);
        OutMessage = FString::Printf(TEXT("Budget set to %.1f."), Budget);
        return true;
    }

private:
    UPROPERTY()
    float Budget = 100.0f;
};
```

Register during `BeginPlay` and unregister during `EndPlay`:

```cpp
UCheatProviderRegistrySubsystem* Registry =
    GetWorld()->GetSubsystem<UCheatProviderRegistrySubsystem>();
Registry->RegisterProvider(this);
```

Provider IDs must be unique within a world. Player-scoped providers should include a stable player identifier in the provider ID.

## Actions

Add an action in `BuildCheatActions`:

```cpp
FCheatActionEntry& Action = OutActions.AddDefaulted_GetRef();
Action.ProviderId = TEXT("ExampleSpawner");
Action.ActionId = TEXT("SpawnAtCursor");
Action.Category = TEXT("Spawner");
Action.Label = TEXT("Spawn at Cursor");
Action.Description = TEXT("Spawns a test actor at the traced cursor position.");
Action.bRequiresWorldLocation = true;
```

Handle it in `ExecuteCheatAction`. Actions requiring a location receive the cursor trace from the requesting client, but the authority must still validate the location before using it.

## Inventory provider

Implement `ICheatInventoryProvider` on a player-related actor or component.

The provider supplies:

- current inventory rows;
- an optional curated item catalog;
- grant behavior;
- remove behavior;
- clear behavior.

The toolkit deliberately does not assume stack semantics, item-definition types, equipment rules, or save behavior.

## Authority and replication

Provider commands execute on the server through `ACheatBridge`. A provider that changes replicated state should still follow normal Unreal replication rules and call `ForceNetUpdate` where appropriate.
