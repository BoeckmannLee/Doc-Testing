---
sidebar_label: "Value sources"
---

# Values and optional integrations

[Manual index](overview.md) · [Quick start](quick-start.md) · [Known limitations](known-limitations.md)

StylizedLiquidToolkit is the core plugin and runtime module. Legacy plugin-owned redirects cover the original StylizedLiquidUI names. It does not require GameplayAbilities or StylizedLiquidToolkitGAS. 

## Manual quick start

1. Enable StylizedLiquidToolkit. The other integration plugin can remain disabled.
2. Create a widget derived from LiquidStatWidget, or use W_LiquidHealthBar.
3. Select Source Mode = Manual and set Current Value / Max Value.
4. Call SetManualValues(Current, Maximum) whenever your gameplay values change. It switches away from any active provider and disconnects it.
5. Optional: bind a material-backed Image named LiquidImage and TextBlocks named ValueText / PercentText.

The existing ApplyValues presentation path still owns fill normalization, thresholds, refill/full callbacks, damage strength, material transition parameters, text, and flare timing. RefreshFromSource reapplies the presentation without creating a new full-strength event. ResetTransitionHistory makes the next sample initial (no refill/full one-shot). SetManualValues retains its bPlayTransitionEffects argument and existing semantics.

The existing bAutoBindToOwningPlayer option now only controls the optional manual pawn-damage subscription. Turn it off if your gameplay already supplies damage-adjusted values, to avoid applying damage twice.

## Blueprint value provider

Create a Blueprint derived from LiquidValueSource. Override GetValues to return a current/maximum pair and true when available. Override OnActivated to bind your game's events; GetContextObject gives the activation context. Call PublishValues on each external value change. Override OnDeactivated to remove your event bindings. Do not implement presentation logic or frame polling in the provider.

Choose Value Provider in the widget and configure its instanced Value Source, or Construct Object from Class with the widget as Outer, then call SetValueSource. The widget activates the source with itself as context unless you supply a different object. When passed a source owned elsewhere, SetValueSource duplicates it for this widget: use GetValueSource to obtain the installed instance before performing runtime initialization.

Use NotifySourceReset before rebinding a provider to a different resource. The next pair establishes a fresh presentation baseline, avoiding a false refill or damage event. Activate/Deactivate manage the source state; implement OnActivated/OnDeactivated rather than relying on callers to invoke parent lifecycle code. Publishing while inactive does nothing.

The widget detaches providers on manual switches, source replacement, and NativeDestruct. Blueprint providers must unbind their own external delegates in OnDeactivated. Native adapters with native handles must also release those handles in BeginDestroy without executing Blueprint callbacks.

## Class ownership

| Class | Plugin / runtime module |
| --- | --- |
| ULiquidStatWidget | StylizedLiquidToolkit / StylizedLiquidToolkit |
| ULiquidValueSource | StylizedLiquidToolkit / StylizedLiquidToolkit |
| ULiquidGASAttributeSource | StylizedLiquidToolkitGAS / StylizedLiquidToolkitGASRuntime |

Existing flask actors, diegetic flask components and material assets remain in StylizedLiquidToolkit. The optional adapter is in a separate plugin; the dependency points from adapter to core, never from core to adapter. Editor-only regression fixtures are excluded from Shipping.

## Optional GAS setup

Install StylizedLiquidToolkitGAS alongside StylizedLiquidToolkit, enable StylizedLiquidToolkitGAS and GameplayAbilities, then restart/rebuild the editor. A core-only consumer should omit the companion plugin and leave GameplayAbilities disabled. A core-only widget asset must not select a GAS provider class: doing so creates an asset dependency even though the core code remains independent. Keep GAS-configured widgets/examples in the companion or your game's content.

Select LiquidGASAttributeSource as the instanced provider on a game/companion-owned widget. Select any valid Current Attribute and Maximum Attribute from your own attribute set. No Health/MaxHealth class is assumed.

For explicit initialization:

1. Construct LiquidGASAttributeSource with the widget as Outer.
2. Call widget.SetValueSource(Source).
3. Call Source.InitializeFromAttributes(ASC, CurrentAttribute, MaximumAttribute).

Alternatively configure the two attributes in defaults and call InitializeFromAbilitySystem(ASC) on the installed source. GetValueSource returns the installed source if duplication occurred. Initialization before activation is also supported when the source is already owned by the widget.

With Auto Discover enabled, a widget context resolves its owning PlayerController, then checks PlayerState first and Pawn second. Controller, pawn, actor, and ASC contexts are also supported. Actor lookup respects the standard interface, then searches for an ASC component. Missing components or not-yet-installed attribute sets are retried on a timer until a readable binding exists. The timer stops once bound; value updates are delegate-driven. Invalid/unselected attributes do not start a retry loop.

Call Rebind after changing the selected attributes, possession, or ASC. InitializeFromAbilitySystem also rebinds immediately. UseAutomaticDiscovery clears the explicit ASC and resumes discovery. Deactivate, rebinding, and destruction remove both attribute handles and any retry timer. A shared current/maximum attribute uses one handle to avoid duplicate updates. The adapter never keeps an ASC alive.


## Write a custom value provider

1. Create a Blueprint child of **LiquidValueSource** in your project, or derive a C++ class from `ULiquidValueSource`.
2. Implement **Get Values** (`GetValues_Implementation` in C++). Return the current/maximum pair and true only when a readable resource exists. Return false while uninitialized.
3. In **On Activated**, resolve the resource from **Get Context Object** and subscribe to its change event. On each resource change call **Publish Values** with the updated pair. The widget owns normalization, material updates, and feedback.
4. In **On Deactivated**, remove those subscriptions. Keep resource references weak where appropriate; avoid keeping destroyed pawns alive.
5. Before switching to a different underlying resource, call **Notify Source Reset**, then publish the new resource's first pair. This prevents that first pair from being interpreted as damage/recovery across unrelated resources.
6. Construct the provider with the widget as Outer and install it using **Set Value Source**, passing your resource/owner as context. The widget activates/deactivates it. Use **Get Value Source** if ownership caused duplication.

The source exposes **OnValuesChanged** and **OnSourceReset**. Do not add a per-frame widget poll when the resource already has change delegates. Test initial low/full state, zero maximum, repeated identical values, resource replacement, destruction, and widget removal.
