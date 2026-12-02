---
title: Troubleshooting
description: Diagnose installation, blank maps, missing markers, input, fog, multiplayer, and cooked assets.
---

# Troubleshooting

First reproduce the issue in the included level after following [quick start](quick-start.md). If it works there, compare your project's component classes, owning player, capture geometry, materials, and cooking rules with the examples.

## Installation and input

| Symptom | Check |
| --- | --- |
| Plugin assets are missing from Content Browser | Enable **Show Plugin Content**, then open the plugin mount |
| Module is missing or incompatible | Verify the folder layout, rebuild against your engine version, and use a compatible C++ toolchain |
| Common UI viewport warning | Configure `CommonGameViewportClient` or a compatible custom subclass |
| Character does not move or look | Check Enhanced Input classes and mapping contexts; use the showcase's own GameMode for its level |
| Showcase keys do nothing in your own game | Bind your project's input actions; showcase key bindings belong to its example controller |

## Maps and markers

| Symptom | Check |
| --- | --- |
| No minimap on the HUD | The base map component does not lay out a widget; create it with the local owning player and call `SetCaptureActor` |
| Blank map but visible icons | Check `Capture` actor tags, proxy registration, show-only primitive count, capture geometry, and materials |
| No local capture | Put the map component on a local PlayerController; check the component capture-class overrides |
| Missing marker artwork | Save a profile with a valid brush and matching tag; check cooking and duplicate tags |
| Marker disappears unexpectedly | Check range, `bEnabled`, hidden owner, marker state, ownership, fog policy, and discovery |
| Marker is offset from its actor | Check anchor/socket, `WorldOffset`, explicit location, and image/canvas alignment |
| Runtime style change is not visible | Assign the tag before the profile; use `ForceRebuildIcons` / `RebuildIcons` after late changes when required |
| Compass is absent | Add `CompassComponent` to the owning pawn, create the widget for that local player, and check HUD space |
| Compass marker has no artwork | Set its own `Icon` and presentation; map profiles do not automatically configure every compass marker |

To log eligible map-marker identity, anchors, projection, and confirmed state in a development session:

```text
ams.Map.DebugMarkers 1
```

Turn it off with `ams.Map.DebugMarkers 0` after inspecting the log.

## Fog and pings

| Symptom | Check |
| --- | --- |
| Fog reveal is misplaced | Align `FogWorldCenter`, `FogWorldSize`, capture projection, and level coordinates |
| Previously visited marker disappears | Choose a discovery policy for persistent landmarks; `VisibleOnly` requires current visibility |
| Fog differs between players | Local exploration is expected; implement team sharing if required |
| `TrySpawnPingAtCursor` misses the visible cursor position | It traces from the viewport center; use the screen-position/map helpers for other placement behavior |
| Crosshair ping fails | Aim at a Visibility-blocking surface within trace range; check local cooldown and controller ownership |
| Changing `DefaultLifetime` does not change expiry | The map component explicitly passes eight seconds; customize its spawn path |
| Custom generic ping has the wrong type/artwork | Set the icon tag/profile on the ping class; base `InitializePing` does not assign its `InPingTag` to the icon |

## Multiplayer and cooked builds

| Symptom | Check |
| --- | --- |
| Remote player is absent or does not move | Check pawn replication, movement, relevancy, and peer marker initialization |
| Marker styles differ by peer | Arbitrary styles are not automatically replicated; initialize them consistently |
| Packaged input/icons work only in the editor | Add path-loaded content to cooking rules; see [packaging](packaging.md) |
| Companion demo cannot join | Use the correct host address, verify the host session is running, and check network reachability for UDP `7777` |
| Demo fails when moving only the EXE | Extract the whole application and retain its Engine/game-data directories |

For a reproducible report, record engine and plugin versions, source plugin versus companion application, standalone/listen-server mode, the failing asset/class, and whether the included lab reproduces it. See [FAQ](faq.md) and [support scope](known-limitations.md).
