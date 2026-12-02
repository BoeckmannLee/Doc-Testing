---
title: Fog and discovery
description: Configure local exploration textures and marker discovery policies.
---

# Fog and discovery

The minimap capture maintains current visibility and accumulated exploration locally. The supplied fullscreen map reads the same local exploration textures. Multiplayer pings do not synchronize exploration between players.

## Enable exploration

Start with the included capture Blueprints and composite materials. Enable `bEnableFogOfWar` on the minimap capture, then set `FogWorldCenter` and `FogWorldSize` to cover your playable area. Configure `FogRevealStampMaterial` and the supplied material setup when creating your own capture subclass.

| Native capture setting | Default |
| --- | --- |
| `bEnableFogOfWar` | `true` |
| `FogWorldCenter` | `(0, 0, 0)` |
| `FogWorldSize` | `20000` world units |
| `ExploredRevealRadiusWorld` | `900` |
| `VisibleRevealRadiusWorld` | `1100` |
| `RevealMoveThresholdWorld` | `150` |
| `FogRenderTargetSize` | `512` |

These are native defaults; the included capture Blueprints may override them. Keep the fog region, capture projection, and your geometry aligned when changing world scale.

## Choose a marker policy

Set the policy on the **Map Icon Component**, then initialize its discovery state for your use case.

| Policy | Behavior in this release |
| --- | --- |
| `AlwaysVisible` | Ignores fog eligibility; other marker visibility checks still apply |
| `VisibleOnly` | Displays while the tracked position is currently visible |
| `ExploredOnly` | Displays once the marker is discovered for that capture, or explicitly marked discovered |
| `HiddenWhenUnexplored` | Uses the same discovery gate as `ExploredOnly` in 1.0.0 |

A native map icon component starts with `VisibleOnly` and `bDiscovered=false`. When an eligible marker enters current visibility, it is recorded as discovered for that capture. Use persistent landmark policies for stations you want to retain after leaving the area. `SetDiscovered(false)` clears the component's discovery records.

Discovery policies evaluate marker eligibility; the exploration render target is a separate visual mask. Completed, depleted, disabled, hidden-owner, ownership-restricted, and out-of-range markers can remain hidden regardless of fog policy.

## Reveal from your game

The minimap capture exposes:

- **Reveal Explored World Location**: add a reveal stamp to local exploration.
- **Update Visible World Location**: update the current visibility region.
- **Is World Location Currently Visible**: query current visibility.
- **Get Explored Fog Render Target** / **Get Visible Fog Render Target**: read the local textures for compatible UI.

Use these to connect custom reveal events or display the data in your own material. The supplied visibility region is radial; line-of-sight occlusion and obstacle-aware visibility need project-specific work.

## Persistence and teams

Exploration textures and per-capture discovery are runtime local data. Team sharing, persistent saves, loading previous exploration, and server-authoritative discovery require your own data model and synchronization. Verify that behavior explicitly when adapting the toolkit to a multiplayer game.
