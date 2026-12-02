---
sidebar_label: "API reference"
---

# API Reference

## Zero-code entry points

- Menu hotkey from `UCheatDeveloperSettings::ToggleKey`.
- Pause hotkey from `UCheatDeveloperSettings::PauseToggleKey`.
- Project Settings page under **Plugins > AelichorCheatToolkit**.

## Blueprint library

`UCheatBlueprintLibrary` exposes:

- `Is Cheat Toolkit Available`
- `Open Cheat Menu`
- `Close Cheat Menu`
- `Toggle Cheat Menu`
- `Is Cheat Menu Open`
- `Request Cheat Snapshot`
- `Register Cheat Provider`
- `Unregister Cheat Provider`

Every menu function accepts an optional local-player index. Shipping builds return false and perform no mutation.

## Core runtime types

### `UCheatLocalPlayerSubsystem`

Owns local hotkey handling, native Slate presentation, authoritative snapshot cache, cursor/input transitions, and client bridge binding.

### `ACheatBridge`

Transient owner-only replicated actor. Receives reliable server commands, performs permission checks, builds player snapshots, invokes providers, and sends results to its owning client.

### `UCheatBridgeWorldSubsystem`

Authority-only bridge lifecycle manager. It only creates bridges for remote controllers when remote access is enabled.

### `UCheatProviderRegistrySubsystem`

World registry for generic and inventory providers. Providers can register from C++, Blueprint, or the Blueprint library.

### `UPauseCheatProviderSubsystem`

Global pause/resume provider. Supports authoritative game pause and near-zero time dilation.

## Internal AI pause state

`UCheatAIPauseSubsystem` is an internal authority-side world subsystem used by
PauseAI/ResumeAI. It is not a provider and requires no registration or project
adapter. It snapshots brain tick eligibility/enabled flags, logic pause ownership,
and active path request IDs. A paused brain cannot re-enable itself through task
callbacks. Resume restores only owned state; stopped trees are not restarted.

## Extension interfaces

### `ICheatProvider`

Use for project-specific fields and actions.

Required behavior:

- return a stable provider ID;
- append fields and actions to snapshots;
- validate and apply field changes;
- validate and execute actions.

### `ICheatInventoryProvider`

Use for project inventory semantics. The interface owns snapshot rows, catalog entries, grants, removals, and clearing.

## Data structures

### `FCheatFieldEntry`

Describes a provider field in the authoritative snapshot:

- provider and field IDs;
- category, label, and description;
- value type and serialized value;
- read-only state;
- optional numeric range.

### `FCheatActionEntry`

Describes a provider action and whether it requires a cursor-derived world location.

### `FCheatCommand`

Network command envelope containing domain, operation, selected player, provider, target ID, value, quantity, and optional world location.

### `FCheatSnapshot`

Owner-only presentation snapshot containing players, attributes, inventory, fields, and actions.

## Convenience components

### `UCheatReflectionProviderComponent`

Exposes selected UObject properties and functions through generic provider commands. The stock menu has three pages and no project-provider editor.

## Configuration

`UCheatDeveloperSettings` controls availability, remote permissions, hotkeys, pause behavior, value limits, optional actor-tag conventions, and optional GAS tags.

## Module dependency for C++ adapters

A project module that includes public toolkit headers should add:

```csharp
PublicDependencyModuleNames.Add("AelichorCheatToolkit");
```

Use a private dependency instead when toolkit types are confined to private implementation files.

## Packaged game reflection

Use explicit ExposedProperties and ExposedActions in packaged Development games. Metadata-driven SparkCheat auto-discovery is available only in editor builds.
