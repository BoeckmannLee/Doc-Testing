---
sidebar_label: "GAS integration"
---

# Optional Gameplay Ability System integration

[Manual index](overview.md) · [Value sources](value-sources.md) · [Multiplayer](multiplayer.md)

## Install the adapter

The **StylizedLiquidToolkitGAS** source plugin is in the companion example-project download. It depends on the **StylizedLiquidToolkit** core and Unreal's **GameplayAbilities** plugin. Copy the companion folder alongside the core in your project's Plugins directory, enable both GAS plugins, then restart/rebuild your Editor target. In the supplied example project both are disabled by default.

The core plugin works without GAS. Keep GAS-configured widget assets in your game or companion content: selecting a GAS provider class creates an asset dependency even if the native core does not depend on GameplayAbilities.

## Bind a widget to arbitrary attributes

1. Create your liquid widget with its owning local player and keep the widget reference.
2. **Construct Object from Class**: choose **LiquidGASAttributeSource**, with the widget as **Outer**. Store the returned source.
3. Call **Set Value Source** on the widget with that source. Use the owning controller/pawn/actor as Context Object if discovery is desired.
4. Call **Initialize From Attributes** on the installed source with your AbilitySystemComponent, Current Attribute, and Maximum Attribute. For health, select your project's health/max-health attributes; no particular AttributeSet class is assumed.
5. Apply a legitimate gameplay attribute change through your game's GAS system. The widget should update from the attribute delegates. The adapter reads values; it does not apply damage, healing, or GameplayEffects.

You can instead select Current/Maximum Attribute in the provider defaults and call **Initialize From Ability System** with the ASC. If a source had a different Outer, `SetValueSource` duplicates it: use **Get Value Source** to retrieve the installed copy before changing its settings or initializing it.

## Discovery, possession, and replication

With Auto Discover enabled, a widget resolves its owning PlayerController and checks PlayerState before Pawn. Explicit ASC, actor, pawn, controller, and widget contexts are supported. Actor discovery uses the standard ability-system interface and then an ASC-component search. Missing ASCs or attribute sets are retried until readable; once bound, updates are delegate-driven. Invalid/unselected attributes do not start retries.

Call **Rebind** after selected attributes, possession, or ASC identity changes, or call **Initialize From Ability System** with the replacement ASC. **Use Automatic Discovery** clears the explicit ASC. Deactivation/rebinding/destruction removes subscriptions and retry timers. Source activation establishes a fresh sample so initial full health does not count as a refill/full-entry event.

For multiplayer, the owning client's ASC/AttributeSet must already replicate correctly, including GAS-required attribute RepNotify handling. The adapter observes the local replicated attributes. Create the widget on the owning local player; it is not itself replicated. Authority and gameplay permission remain your resource system's responsibility.

## Troubleshoot

If the provider class is absent, check the companion plugin, GameplayAbilities, rebuild output, and Editor restart. If values stay invalid, select two valid attributes on the correct ASC and confirm its attribute set is installed. If updates stop after respawn, rebind to the replacement ASC/context. If a core-only project asks for the GAS module, inspect widget/provider asset dependencies and remove the GAS-configured asset reference. See [Troubleshooting](troubleshooting.md) for the shared presentation checks.
