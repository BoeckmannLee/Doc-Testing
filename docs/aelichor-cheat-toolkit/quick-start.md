---
sidebar_label: "Quick start"
---

# Getting Started

## 1. Enable the plugin

Enable **AelichorCheatToolkit** in the Plugins window and restart the editor. The plugin does not require a custom GameMode, controller, pawn, HUD, or CommonUI setup.

The plugin descriptor enables Unreal's Gameplay Abilities plugin for the optional GAS attribute tools.

## 2. Configure the toolkit

Open:

```text
Project Settings > Plugins > AelichorCheatToolkit
```

Recommended first-pass settings:

- **Enable Cheat Menu:** enabled for development.
- **Toggle Key:** `K` by default.
- **Pause Toggle Key:** `Pause/Break` by default.
- **Allow Remote Clients:** disabled unless deliberately testing client-issued cheats.
- **Enemy Actor Tag:** leave empty until your project has a matching tag for the kill-enemies utility.
- **God Mode Loose Tag:** configure it when your GAS project defines an immunity tag.

## 3. Open the menu

Start PIE or Standalone and press the configured menu key.

The built-in tabs are:

- **Attributes:** active GAS attributes on the selected player.
- **Inventory:** data supplied by an inventory provider.
- **Utilities:** player, enemy-tag, AI, gameplay-tag, pause, and simulation tools.

While the toolkit is open, local gameplay movement, camera look, and actions are blocked. Held movement and ability inputs are released when it opens, including automatic fire. Menu controls and text entry remain usable. Closing it restores the local cursor and input state; Escape and the configured menu key also close it. This input lock is always enabled.

## 4. Test pause

Press the configured pause hotkey. The default mode uses near-zero global time dilation so Slate input and network processing continue. The previous dilation is restored on resume.

Select **Authoritative Game Pause** in settings when the project specifically requires Unreal's real pause path.

## 5. Test multiplayer permissions

The defaults deny remote clients. For a controlled development server:

```ini
[/Script/AelichorCheatToolkit.CheatDeveloperSettings]
bAllowRemoteClients=True
```

To permit remote world-wide controls such as pause, AI control, cleanup, or provider actions:

```ini
bAllowRemoteClientsToUseGlobalCommands=True
```

Do not use these settings on an untrusted public server.

## 6. Add project integrations

Built-in attributes require no adapter. Inventory and project-specific systems use interfaces:

- `ICheatInventoryProvider`
- `ICheatProvider`
- `UCheatReflectionProviderComponent`

Continue with [Provider Integration](/docs/aelichor-cheat-toolkit/provider-integration).

## Blank-project smoke test

Before shipping a plugin package for an engine version:

1. Create a blank C++ project.
2. Enable only AelichorCheatToolkit and its required Gameplay Abilities dependency.
3. Compile Development Editor.
4. Run PIE and open/close the menu.
5. Verify the menu displays an empty Attributes and Inventory state without warnings.
6. Test pause and resume.
7. Package Development and Shipping builds.
8. Confirm Shipping creates no cheat bridge or hotkey behavior.
