---
sidebar_label: "Aelichor Cheat Toolkit"
slug: /aelichor-cheat-toolkit
---

# Aelichor Cheat Toolkit

Version **1.0.0** · **Unreal Engine 5.7 and 5.8** · **Windows x64**.

Start with the [quick start](quick-start.md), learn [how to use the menu](using-the-toolkit.md), browse the [19 console commands](console-commands.md), or [download the offline documentation](downloads.md). See the [settings reference](settings.md) and [troubleshooting](troubleshooting.md) for project configuration and common issues.

A drop-in, server-authoritative runtime cheat menu and extension framework for Unreal Engine projects.

The plugin is intentionally self-contained. Enabling it does not require replacing a GameMode, PlayerController, PlayerState, pawn, HUD, or UI framework. The built-in interface is native Slate, the networking bridge is spawned transiently, and all runtime systems are excluded from Shipping builds.

## Features

- Configurable runtime menu hotkey, `K` by default.
- Configurable pause hotkey, `Pause/Break` by default.
- Standalone, listen-server, and permission-gated client/server workflows.
- Gameplay Ability System attribute discovery and authoritative base-value editing.
- Extensible inventory integration through `ICheatInventoryProvider`.
- Extensible project controls through `ICheatProvider`.
- Reflection provider component for exposing ordinary UObject properties and functions without writing a custom panel.
- Blueprint library for opening the menu and registering providers without project-class replacement.
- Three native pages: Attributes, Inventory, and Utilities.
- Immediate provider-free AI brain/service and navigation pause with state-preserving resume.
- God mode, enemy-tag and AI controls, gameplay-tag controls, teleportation, pause, and time controls.
- 19 registered console commands with help and authoritative snapshots.
- Secure defaults: remote clients are denied until explicitly enabled.
- No runtime content assets and no required Widget Blueprints.

## Installation

### Fab / engine installation

1. Install the plugin for the desired Unreal Engine version through Fab or the Epic Games Launcher.
2. Enable **AelichorCheatToolkit** in **Edit > Plugins > Tools**.
3. Restart the editor when prompted.
4. Open **Project Settings > Plugins > AelichorCheatToolkit**.
5. Start PIE or Standalone and press `K`.

### Project plugin installation

Copy the `AelichorCheatToolkit` folder to:

```text
YourProject/Plugins/AelichorCheatToolkit
```

Regenerate project files for a C++ project, build, enable the plugin, and restart the editor.

The plugin declares Unreal's Gameplay Abilities engine plugin as its one feature dependency because the built-in Attributes tab supports GAS. Projects without an Ability System Component can still use every other part of the toolkit; the Attributes tab simply remains empty.

## Runtime footprint

When enabled in a non-Shipping gameplay world, the plugin creates:

- local input handling for active local players; the dedicated pause hotkey registers only for the primary local player;
- one provider registry per gameplay world;
- one transient, owner-only bridge per permitted PlayerController on the authority;
- provider subsystems only for built-in global tools such as pause;
- internal authority-side AI pause bookkeeping that restores owned tick/path state.

No project gameplay class is replaced or modified. Remote bridges are not spawned when remote-client access is disabled.

The plugin contains code only: `CanContainContent` is disabled, and there is no `Content` directory or runtime content mount.

## Security defaults

The marketplace defaults are deliberately conservative:

```ini
bAllowRemoteClients=False
bAllowRemoteClientsToTargetOtherPlayers=False
bAllowRemoteClientsToUseGlobalCommands=False
```

Shipping builds create none of the cheat subsystems. Treat enabling remote cheats on a public server as an explicit development decision.

## Project integrations

Generic providers remain available to project integrations through the public
C++/Blueprint API. This version has no generic provider console commands or
project-provider page. The dedicated `Aelichor.ToggleGamePause` command uses the
built-in pause provider internally. Use one of three integration paths:

1. Add `UCheatReflectionProviderComponent` to an actor and expose selected properties/actions.
2. Implement `ICheatProvider` for a custom project system.
3. Implement `ICheatInventoryProvider` for a project inventory.

Blueprint-only projects can call `UCheatBlueprintLibrary::RegisterCheatProvider` after creating a provider object or component.

See [Provider Integration](/docs/aelichor-cheat-toolkit/provider-integration) for complete examples.

## Documentation

- [Getting Started](/docs/aelichor-cheat-toolkit/quick-start)
- [Provider Integration](/docs/aelichor-cheat-toolkit/provider-integration)
- [Multiplayer and Security](/docs/aelichor-cheat-toolkit/multiplayer-and-security)
- [Publisher Packaging Guide](/docs/aelichor-cheat-toolkit/publisher/packaging)
- [Release Test Plan](/docs/aelichor-cheat-toolkit/publisher/release-test-plan)
- [API Reference](/docs/aelichor-cheat-toolkit/api-reference)
- [Console Commands](/docs/aelichor-cheat-toolkit/console-commands)
- [Console Gameplay Verification](/docs/aelichor-cheat-toolkit/verification/console-gameplay)
- [Multiplayer Console Verification](/docs/aelichor-cheat-toolkit/verification/multiplayer-console)
- [AI Pause Verification](/docs/aelichor-cheat-toolkit/verification/ai-pause)
- [Changelog](/docs/aelichor-cheat-toolkit/changelog)

## Compatibility policy

This release supports Unreal Engine 5.7 and 5.8 on Windows 64-bit. BuildPlugin validation used UE 5.7.4 and UE 5.8.4 with Development Editor, Development game, and Shipping game configurations. Install the package matching your engine branch. See [packaging compatibility](verification/packaging.md) for the validation scope and clean-project results.

## Support boundary

The plugin provides generic interfaces rather than guessing a project's inventory, progression, account, mission, or director implementation. Those systems require a small provider adapter, with examples included in the documentation.
