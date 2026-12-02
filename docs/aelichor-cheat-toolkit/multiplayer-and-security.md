---
sidebar_label: "Multiplayer and security"
---

# Multiplayer and Security

The cheat toolkit is a development tool with server-authoritative mutation. Its security model is intentionally conservative, but it is not a replacement for a production administration or identity system.

## Architecture

1. A world subsystem on the authority reconciles permitted PlayerControllers.
2. Each permitted controller receives one transient `ACheatBridge` owned by that controller.
3. The bridge is owner-only relevant and receives reliable server RPCs.
4. The server resolves the requested target and validates configured permissions.
5. Attributes, inventory, providers, and utilities execute on the authority.
6. The bridge returns an owner-only result and refreshed snapshot.

## Default permissions

```ini
bAllowRemoteClients=False
bAllowRemoteClientsToTargetOtherPlayers=False
bAllowRemoteClientsToUseGlobalCommands=False
```

With these defaults:

- Standalone works.
- A listen-server host can use the toolkit.
- Dedicated-server clients do not receive bridges.
- Remote clients cannot request snapshots or mutations.
- No remote world-wide commands are available.

## Permission layers

### Allow Remote Clients

Creates owner-only bridges for remote controllers and permits self-targeted commands in non-Shipping builds.

### Allow Remote Clients To Target Other Players

Allows an approved remote client to select and modify another PlayerController. Keep this disabled unless the server is fully trusted.

### Allow Remote Clients To Use Global Commands

Allows world-wide provider commands and utilities, including pause, AI control, cleanup, and time dilation.

Permissions are checked on every server RPC, including snapshots and raw
commands. Changing client-local settings cannot grant access. Revoking remote
access removes that client's bridge; revoking target/global permission rejects
the next request even through an existing bridge. Global permission and
other-player permission are independent: a global command with an explicit
other-player target requires both.

## Shipping builds

The plugin uses compile-time `UE_BUILD_SHIPPING` guards. In Shipping builds:

- world and local-player cheat subsystems do not create;
- hotkeys are not registered;
- bridges are not spawned;
- commands report disabled if invoked indirectly.

Still perform the Shipping test in the release matrix. Build configuration and platform integrations can expose mistakes that source review misses.

## Provider responsibilities

The bridge validates coarse permissions. Providers must validate their own data:

- clamp numeric values;
- reject unknown identifiers;
- validate cursor/world locations;
- verify actor ownership and lifecycle;
- avoid loading arbitrary classes supplied by untrusted clients;
- call only authority-safe APIs;
- preserve normal replication and save rules.

For public administration tools, add a project-specific identity/role check before enabling remote commands. Do not treat possession of the plugin or knowledge of a command name as authentication.

## Logging

Every bridge command logs requester, target, domain, operation, result, and message. Providers should add structured logs for high-impact actions such as currency grants, account progression changes, or destructive world operations.

## Pause modes

**Near-Zero Time Dilation** is the marketplace default. It keeps Slate input and network processing alive, making it safer for multiplayer development and ensuring the pause hotkey can resume the simulation.

**Authoritative Game Pause** uses Unreal's game-pause path. It is useful when testing pause-aware ticking, but projects should verify their networking, UI, audio, and input behavior before using it with remote clients.

## Dedicated servers

A dedicated server creates bridges only when remote-client access is enabled. This avoids idle replicated actors in the default configuration.

## Recommended development profiles

### Local development

```ini
bAllowRemoteClients=False
```

### Trusted multiplayer QA

```ini
bAllowRemoteClients=True
bAllowRemoteClientsToTargetOtherPlayers=False
bAllowRemoteClientsToUseGlobalCommands=False
```

### Trusted host/admin testing

Enable additional permissions only for authenticated development accounts and private servers.
