---
sidebar_label: "Settings reference"
---

# Settings reference

Open **Project Settings > Plugins > AelichorCheatToolkit**. Settings are provided by `UCheatDeveloperSettings`, using the `AelichorCheatToolkit` config name.

The values below are the 1.0.0 release defaults from `DefaultAelichorCheatToolkit.ini` and `CheatDeveloperSettings.h`.

## Availability and permissions

| Config property | Default | Purpose |
| --- | --- | --- |
| `bEnableCheatMenu` | `True` | Master availability switch. Shipping builds remain disabled. |
| `bAllowRemoteClients` | `False` | Allow remote clients to receive their owner-only bridge and use permitted self-targeted cheats. |
| `bAllowRemoteClientsToTargetOtherPlayers` | `False` | Allow an approved remote client to modify another player. |
| `bAllowRemoteClientsToUseGlobalCommands` | `False` | Allow an approved remote client to use world-wide provider, AI, pause, and time commands. |

The server checks these permissions for each request. Global and other-player permissions are independent. A global command with an explicit other-player target needs both. See [multiplayer and security](multiplayer-and-security.md).

## Input

| Config property | Default | Purpose |
| --- | --- | --- |
| `ToggleKey` | `K` | Open or close the menu. An invalid key disables this hotkey. |
| `bEnablePauseHotkey` | `True` | Enable the dedicated pause key. Disabling it keeps the Utilities pause action available. |
| `PauseToggleKey` | `Pause` | Pause/Break toggles the configured pause behavior. |
| `bShowHotkeyNotifications` | `True` | Display a short result after the pause hotkey is used. |

The gameplay input lock is mandatory while the menu is open. The old `bBlockMovementWhileOpen` option is no longer available. See [using the toolkit](using-the-toolkit.md).

## Pause

| Config property | Default | Purpose |
| --- | --- | --- |
| `PauseMode` | `TimeDilation` | Near-zero time dilation. Use `GamePause` for authoritative Unreal game pause. |
| `PausedTimeDilation` | `0.0001` | Requested dilation while paused in TimeDilation mode. The settings UI clamps this to 0.0001–0.1; active world safety limits still apply. |
| `bRestorePreviousTimeDilation` | `True` | Restore the dilation active before pausing rather than force 1.0. |

The pause-mode value is separate from `Aelichor.SetTimeDilation`, whose server command limits are 0.01–20. Validate your project's networking, UI, input, and audio when choosing authoritative game pause.

## Limits and project conventions

| Config property | Default | Purpose |
| --- | --- | --- |
| `MaxInventoryGrantQuantity` | `9999` | Maximum requested inventory grant quantity. The settings UI range is 1–100000. |
| `MinAttributeValue` | `-1000000000.0` | Lower toolkit clamp for attribute base-value edits. |
| `MaxAttributeValue` | `1000000000.0` | Upper toolkit clamp for attribute base-value edits. |
| `EnemyActorTag` | `None` | Optional actor tag used by Kill All Enemies. Configure a project-specific value before using it. |
| `GodModeLooseTag` | Unset | Optional registered gameplay tag used by the GAS god-mode toggle. |

Your AttributeSet and inventory provider remain responsible for their own validation. The generic defaults do not define your project's health, currency, item, or damage rules.

## Project configuration example

Set project overrides in `Config/DefaultAelichorCheatToolkit.ini` rather than changing the installed plugin's copy:

```ini
[/Script/AelichorCheatToolkit.CheatDeveloperSettings]
bEnableCheatMenu=True
ToggleKey=K
bEnablePauseHotkey=True
PauseToggleKey=Pause
PauseMode=TimeDilation
bRestorePreviousTimeDilation=True
bAllowRemoteClients=False
bAllowRemoteClientsToTargetOtherPlayers=False
bAllowRemoteClientsToUseGlobalCommands=False
```

For trusted multiplayer QA, deliberately enable `bAllowRemoteClients` on the server and add only the target/global permissions required by that test. Settings do not provide an account or role authentication system.
