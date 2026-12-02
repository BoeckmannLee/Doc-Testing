---
sidebar_label: "Console commands"
---

# Console commands

The current toolkit registers **19 commands**. In a non-Shipping game or PIE session, open Unreal's console with `~` and type
`Aelichor.Help`. Every command is registered for autocomplete and supports the
standard Unreal `?` help suffix. `Aelichor.List` prints an authoritative snapshot
of players, attributes, inventory/catalog IDs, provider fields, and provider actions.
Results appear in the game console and Output Log (`LogAelichorCheatConsole`).

Player commands target yourself, independently of the menu's selected player.
Append `-Player=<id>` to target a player ID shown by `Aelichor.List`.
Commands use the same server bridge, enable setting, and remote-client/target/global
permissions as the menu. They are not registered in Shipping builds.
Angle brackets are required values. Square brackets are optional; omit the brackets
when typing commands. Quote IDs or values containing spaces.

## Player, world, and time

| Command | Effect |
| --- | --- |
| `Aelichor.ToggleGodMode` | Toggle god mode for the target player. |
| `Aelichor.TeleportToCursor [X Y Z]` | Teleport to the cursor/aim hit or supplied ground location, with pawn-height adjustment. |
| `Aelichor.KillSelf` | Kill the target player. |
| `Aelichor.KillAllEnemies` | Kill actors carrying the configured enemy tag. |
| `Aelichor.PauseAI` | Pause AI decision/service ticks and active path-following movement immediately, without a provider. |
| `Aelichor.ResumeAI` | Restore owned brain tick state and resume the same paused move requests. |
| `Aelichor.SetTimeDilation <factor>` | Set global time dilation; existing server limits are 0.01 to 20. |
| `Aelichor.ToggleGamePause` | Toggle the configured pause mode through the GamePause provider. |
| `Aelichor.AddLooseGameplayTag <tag>` | Add an existing registered gameplay tag to the target player. |
| `Aelichor.RemoveLooseGameplayTag <tag>` | Remove a loose gameplay tag from the target player. |

## Attributes and inventory

| Command | Effect |
| --- | --- |
| `Aelichor.Attribute.Set <AttributeSetClassPath> <AttributeName> <value>` | Set an attribute base value. |
| `Aelichor.Attribute.Add <AttributeSetClassPath> <AttributeName> <delta>` | Add to an attribute base value. |
| `Aelichor.Attribute.Reset <AttributeSetClassPath> <AttributeName>` | Restore the attribute's class-default base value. |
| `Aelichor.Inventory.Grant <ItemId> [quantity=1]` | Grant an item through the target inventory provider. |
| `Aelichor.Inventory.Remove <InstanceId> [quantity=1]` | Remove a quantity from an inventory stack. To remove a stack, supply its full quantity. |
| `Aelichor.Inventory.Clear` | Clear the target inventory. |

Copy class paths and IDs from `Aelichor.List`. Inventory commands require a project
inventory provider, just as the menu does. Existing server limits still apply.
Health edits execute normal GAS attribute notifications so Lyra's HUD
updates immediately. Inventory quantities refer to stack counts; partial removal
preserves the remaining stack and its quickbar slot. Grants still enter inventory
when all quickbar slots are occupied.

```text
Aelichor.Attribute.Set /Script/LyraGame.LyraHealthSet Health 100
Aelichor.Attribute.Add /Script/LyraGame.LyraHealthSet Health -25 -Player=1
```

## Menu and help

```text
Aelichor.Menu
Aelichor.List [-Player=<id>]
Aelichor.Help
```

The stock menu has Attributes, Inventory, and Utilities. Generic providers remain
internal/public-API extension points. Generic provider console commands and
built-in run/director controls are absent. `Aelichor.ToggleGamePause` keeps its
fixed GamePause action route.
