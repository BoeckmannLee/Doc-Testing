---
sidebar_label: "API reference"
---

# API and extension reference

[Manual index](overview.md)

All core headers below are relative to `Source/StylizedLiquidToolkit/Public`. Add `StylizedLiquidToolkit` to your module dependencies when including them; add `UMG` when your own code directly uses its classes. Exact Blueprint display names are humanized from these C++ identifiers.

| Type / header | Main calls or contract |
| --- | --- |
| `ULiquidStatWidget` — `UI/LiquidStatWidget.h` | SetManualValues, SetValueSource, GetValueSource, RefreshFromSource, ResetTransitionHistory, GetOrCreateLiquidMaterial; getters GetCurrentValue, GetMaximumValue, GetFillPercent, HasValidValue, IsLowWarningActive, IsFullStrength |
| `ULiquidValueSource` — `Values/LiquidValueSource.h` | Provider lifecycle/value-pair contract; implement a resource adapter and signal value changes rather than polling the widget each frame |
| `AFlaskActorBase` — `Actors/FlaskActorBase.h` | SetFlaskValue, SetFlaskFillPercent, ApplyFlaskDamage, ApplyFlaskRestore, ResetFlaskValue, GetFlaskFillPercent, GetDisplayedLiquidFill, GetMaximumFlaskValue, StopAutomaticTest/StartAutomaticTest |
| `UStylizedLiquidBubbleComponent` · `Components/StylizedLiquidBubbleComponent.h` | SetBubbleMode, GetBubbleMode, SetMaterialBubbleOpacity, GetMaterialBubbleOpacity, SetBubblesEnabled, RefreshBubbles, ResetBubbles |
| `ELiquidBubbleMode` · same header | Off, Material, Niagara; exclusive bubble presentation |
| `UStylizedLiquidBubbleVolume` · `Data/StylizedLiquidBubbleVolume.h` | Editor-baked interior distance grid, selected by the profile BubbleVolume field |
| `FFlaskVisualDataRow` — `Data/FlaskVisualDataRow.h` | Geometry/material/profile row fields; see Container profiles |
| `UStylizedLiquidSloshComponent` | SetPhysicalSloshEnabled, ResetPhysicalSlosh, AddPhysicalSloshImpulse, RefreshLiquidPlane, SetDisplayedFillForSlosh, ConfigureLiquidPresentation; see slosh guide for full contract |
| `UStylizedLiquidReplicationComponent` | AuthoritySetLiquidFill, AuthorityApplyLiquidDamage, AuthorityApplyLiquidRecovery, AuthorityResetLiquid, AuthorityTriggerFullFlare, GetCurrentLiquidFill, GetLiquidState, GetEventSequence, HasSynchronizedClock |
| `UReplicatedLiquidResourceComponent` | AuthoritySetValues and owner-only Current/Maximum replication; broadcasts OnValuesChanged |
| `UReplicatedLiquidValueSource` — `Values/ReplicatedLiquidValueSource.h` | Bind the owning local widget to the resource component or its owning actor |
| `ULiquidGASAttributeSource` — companion plugin | InitializeFromAttributes, InitializeFromAbilitySystem, Rebind, UseAutomaticDiscovery; optional GAS only |

## Widget events

`OnLanternUpdated(CurrentValue, MaximumValue, FillPercent, bIsLow, bIsFull)` fires for accepted samples. `OnLowWarningChanged(bIsLow)` tracks warning state, `OnLanternRefilled(ValueDelta, NormalizedDelta)` is meaningful refill feedback, and `OnFullStrengthReached()` is a full-entry event. The names retain the original lantern API.

## Flask events and units

`OnFlaskValueChanged(PreviousValue, CurrentValue, MaximumValue, FillPercent)`, `OnFlaskDamaged(DamageAmount, NormalizedDamage)`, and `OnFlaskRestored(RestoreAmount, NormalizedRestore)` expose both resource and normalized data. Raw local damage/restore use flask units. Replication component damage/recovery use normalized amounts. Avoid confusing a raw amount of 25 with a normalized amount of 0.25.

`SetMaximumFlaskValue` and `SetInitialFlaskValue` exist as plain C++ methods, not Blueprint-callable functions. Blueprint authors configure those exposed properties in Details. GetFlaskFillPercent is the target; GetDisplayedLiquidFill is the visible interpolated value.

## Custom actor/material integration

The stock actor adapter relies on BP_Flask's `FindAndSetVisuals`, `UpdateLiquidVisuals`, `BodyMID`, `SurfaceMID`, `DisplayedFill`, and `FillTimeline`. Preserve those when extending it. The final surface transform goes through `ApplyLiquidPlanePresentation`. A custom actor must explicitly configure mesh/MID/profile presentation; adding the replication or slosh component cannot discover an arbitrary shader/geometry contract.

Material parameter names and shader availability are listed in [MaterialParameters](material-parameters.md). The supported ownership model is one active MID per visual instance, updated through the appropriate widget/actor presentation path. Cache the MID; do not generate it on every Tick. A runtime parameter write to a nonexistent name is not proof the shader supports that feature.

## Bubble presentation

Every `AFlaskActorBase` owns `UStylizedLiquidBubbleComponent`. `SetBubbleMode(ELiquidBubbleMode)` selects Off, Material, or Niagara exclusively. `SetMaterialBubbleOpacity` preserves the material ambient setting across mode changes; `RefreshBubbles` picks up replacement visual materials; `ResetBubbles` clears particle history. `SetBubblesEnabled(true/false)` is the legacy Niagara/Off shortcut. `UStylizedLiquidBubbleVolume` stores a baked interior grid referenced by `FFlaskVisualDataRow.BubbleVolume`. See [Niagara bubbles](niagara-bubbles.md) for complete behavior and controls.

The bubble component's native settings are SpawnRate=14, RiseSpeed=7, BubbleSize=0.85, BubbleColor=(0.55, 0.9, 1, 0.8), and InteriorRadius=0. The authored ranges and reset/refresh behavior are listed in the bubble guide. Retrieve LiquidBubbles from the actor's component list in Blueprint. Gameplay fill still goes through the flask/authority APIs; bubble mode is cosmetic local presentation.

Editor console commands: `StylizedLiquid.BuildNiagaraBubbles` rebuilds generated system/modules, and `StylizedLiquid.BuildBubbleVolumes` bakes supported core/demo profile tables. They author content, so duplicate customized assets and read the Output Log. The core editor module also registers the default system/material with the cook delegate; it is not a runtime game module.
