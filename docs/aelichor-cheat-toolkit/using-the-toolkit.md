---
sidebar_label: "Using the toolkit"
---

# Using the toolkit

The native Slate menu has three tabs: **Attributes**, **Inventory**, and **Utilities**. Run a non-Shipping PIE, Standalone, or Development game session, then press **K**. Select a permitted target player and request a fresh snapshot when you need to refresh the displayed state.

## Menu and gameplay input

While the menu is open, the toolkit blocks the local player's movement, camera look, and gameplay actions. Held movement and input-driven abilities are released when it opens. Text fields and menu buttons stay interactive. Close with **K**, **Escape**, or the menu's Close button to restore the input state owned by the toolkit.

Opening the menu does not pause the world or grant immunity. Other players, physics, and effects can continue. Use the pause hotkey or the Utilities pause action when you want to suspend the simulation.

## Attributes

The selected player needs an active Gameplay Ability System component and AttributeSets. Each row shows:

| Field or action | Meaning |
| --- | --- |
| Current | The attribute's current value, including active gameplay effects. |
| Base | The authoritative base value that Set and Add modify. |
| Default | The class-default base value used by Reset. |
| Set | Replace the base value with the entered number. |
| Add | Add the entered delta to the base value. Enter a negative number to subtract. |
| Reset | Restore the class-default base value. |

The server applies the configured attribute limits. Your AttributeSet can apply additional clamps. Read the result message and refreshed snapshot to see the actual applied values.

For example, increasing a maximum-health attribute does not necessarily fill current health. Edit the health attribute separately if that is the state you want to test. Your project's GAS notifications and HUD bindings determine how the result is presented. The [MaxHealth verification record](verification/max-health.md) describes the publisher's Lyra test fixture and its additional HUD changes.

An empty Attributes tab is expected in projects without GAS attributes. The other tabs remain available.

## Inventory

Inventory is an integration point for your project's inventory system. Implement `ICheatInventoryProvider` to supply inventory rows, approved catalog IDs, grants, removals, and clearing.

- Grant an approved item ID and quantity, or choose a provided catalog entry.
- Remove a quantity using an inventory instance ID.
- To remove an entire stack with the console, supply its full current quantity.
- Clear uses the project's provider implementation and should perform the required equipment and inventory cleanup.

Copy exact item and instance IDs from `Aelichor.List`. The toolkit does not define your item assets, stacking, equipment, or save semantics. See [provider integration](provider-integration.md).

## Utilities

Utilities cover the selected player's god mode, teleportation and death; tagged enemies; AI pause/resume; gameplay tags; global time dilation; and game pause.

Configure **Enemy Actor Tag** before using the tagged-enemy operation. It uses an actor tag, which is separate from a registered GAS gameplay tag. Loose gameplay-tag commands require a tag already registered in your project.

**Pause AI** suspends brain-driven decisions and services and pauses active path-following movement. **Resume AI** restores state owned by the toolkit. Existing projectiles, physics, independent timers, and custom systems outside the AI brain may continue; see the [AI pause scope](verification/ai-pause.md#scope).

**Pause/Break** toggles the configured game-pause behavior without opening the menu. The default uses near-zero time dilation so input and networking continue. The settings also offer Unreal's authoritative game-pause path. See [settings](settings.md).

## Console workflow

Open Unreal's console with `~`, then run:

```text
Aelichor.Help
Aelichor.List
```

Use the snapshot to find actual attribute class paths, names, player IDs, and inventory IDs before entering mutations. Console player commands target the requester by default, independently of the menu's selected player. Append `-Player=<id>` to select another permitted player.

The [console reference](console-commands.md) lists all 19 registered commands. Generic provider editing uses the public integration API; the stock menu has no provider editor tab or generic provider console commands.

## Multiplayer and Shipping

Standalone and the listen-server host work with the release defaults. Remote clients are denied until the server enables them. Cross-player targeting and global commands need their own permissions. Client-local configuration cannot grant server access. Follow [multiplayer and security](multiplayer-and-security.md) for a controlled test setup.

The toolkit is disabled in Shipping builds. Use a Development game build for packaged testing.
