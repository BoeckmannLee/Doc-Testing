---
sidebar_label: "Troubleshooting"
---

# Troubleshooting

## K does not open the menu

1. Confirm **AelichorCheatToolkit** is enabled under **Edit > Plugins > Tools**, then restart the editor if needed.
2. Use PIE, Standalone, or a Development game. Shipping builds do not create the cheat subsystems or register hotkeys.
3. Check `bEnableCheatMenu` and the configured `ToggleKey` in Project Settings.
4. If you are a remote client, check the server's remote-client permission. The release defaults deny remote access.
5. Check the Output Log for the command result. The Blueprint menu entry points are also available through `UCheatBlueprintLibrary`.

Start with the [quick start](quick-start.md) for installation and the first local session.

## Attributes is empty

The selected player needs an active Gameplay Ability System component and AttributeSets. The plugin discovers GAS attributes; it does not create a health or resource system for your project. Confirm the target player and request a refreshed snapshot. Non-GAS projects can use the other tools.

For a C++ adapter, add the toolkit module dependency described in the [API reference](api-reference.md#module-dependency-for-c-adapters).

## The displayed number differs from the entered attribute value

**Set** and **Add** modify the base value. **Current** can also include active effects, and **Reset** uses the class-default base value. The toolkit and your AttributeSet can clamp the result. Read the applied base/current values in the result and refreshed snapshot.

Increasing maximum health does not automatically imply current health should increase. Set Health separately when that is your test goal. Ensure the project HUD listens to the relevant GAS notifications and uses the live maximum. The [MaxHealth record](verification/max-health.md) documents the publisher's Lyra-specific HUD fixture; those project changes are not bundled with the plugin.

## Inventory is empty or a grant fails

Implement `ICheatInventoryProvider` for your project's inventory and make it discoverable for the selected player. Supply inventory rows and, optionally, approved catalog entries. Use `Aelichor.List` to inspect the actual item and instance IDs. Respect the configured quantity limit and your provider's validation.

The toolkit has no built-in item database or equipment rules. Follow [provider integration](provider-integration.md).

## A reflection field disappears in a packaged Development game

`SparkCheat` metadata discovery is editor-only. Configure the component's serialized `ExposedProperties` and `ExposedActions` explicitly for packaged Development builds. Check property paths and action signatures against the [provider integration guide](provider-integration.md#option-a-reflection-provider-component).

## A custom provider does not appear as a menu tab or console command

Version 1.0.0 has three stock tabs: Attributes, Inventory, and Utilities. Generic providers are public API extension points. The release has no generic provider editor, `Provider.Set` command, or `Provider.Action` command. Create a project-specific entry point to use custom provider fields and actions.

## Remote commands or another-player targets are denied

Check the server's three independent settings: remote access, other-player targeting, and global commands. A client cannot enable its own access. Revoking access removes a remote bridge, and the server validates subsequent requests against its current permissions.

Console player commands default to the requester, independently of the selected menu player. Copy a player ID from `Aelichor.List` and use `-Player=<id>` only when the server permits that target. See [multiplayer and security](multiplayer-and-security.md).

## Kill All Enemies finds no actors

Configure **Enemy Actor Tag** and apply that actor tag to the intended actors on the authority. The default is `None`. Actor tags and registered GAS gameplay tags are different systems.

## A gameplay-tag command is rejected

The tag must already be registered in the project. Use its exact name. `GodModeLooseTag` is optional and should refer to a tag your damage/GAS implementation understands.

## Pause AI leaves some movement or effects running

AI pause covers brain-driven decisions/services and active path following. Independent timers, physics, ability tasks, custom attack systems, and already emitted projectiles or effects can require project-specific pause or cancellation handling. See the [verified scope](verification/ai-pause.md#scope).

## The world keeps running while the menu is open

The menu blocks the local player's controls. It does not pause simulation or grant immunity. Press **Pause/Break** or use the Utilities pause action. If testing Unreal's real pause behavior, select **Authoritative Game Pause** and verify the project's pause-aware input and networking. See [settings](settings.md#pause).

## A command name from an older build is missing

Run `Aelichor.Help` for the 19 registered release commands. Run/director controls, refill-vitals, cooldown reset, pickup cleanup, forced respawn, and generic provider console commands were removed. Normal project death and automatic respawn remain project behavior. See the [console reference](console-commands.md) and [changelog](changelog.md).

## Collect useful diagnostic information

Record the toolkit version, exact Unreal Engine version, Win64 build configuration, network role, configured permissions, reproduction steps, and the command/result from the game console or Output Log. Console output uses `LogAelichorCheatConsole`. Bridge logs identify requester, target, operation, result, and message.

The [release verification pages](verification/packaging.md) describe the tested scope. Historical Lyra automation harnesses and evidence paths refer to the publisher's test project and are not part of the customer plugin.
