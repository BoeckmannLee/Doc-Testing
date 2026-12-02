---
title: Showcase and companion demo
description: Explore the included navigation lab and the separate Windows host/join application.
---

# Showcase and companion demo

Open `/WorldNavigationToolkit/Maps/L_NavigationShowcase` and press Play after completing the [quick start](quick-start.md). The plugin-owned lab has a central hub, Merchant Square, East Archive, South Foundry, and West Observatory, with landmark, merchant, quest, enemy, and player markers.

![Overview of the included navigation lab and its four stations.](/img/world-navigation-toolkit/showcase-lab.png)

## Controls

These controls belong to the showcase; bind your own input when integrating the toolkit.

| Input | Action |
| --- | --- |
| `WASD` / mouse / `Space` | Move / look / jump |
| `M` or `Tab` | Toggle fullscreen map |
| Mouse wheel | Zoom the active map |
| `Q` or middle mouse | Normal ping at crosshair |
| `E` | Danger ping at crosshair |
| Fullscreen left click / right click | Normal / danger ping at clicked map position |
| `F` | Toggle exploration fog |
| `1` / `2` / `3` / `4` | Visit navigation stations |
| `Home` | Return to central hub |

## Things to inspect

- Compare the minimap and fullscreen map while moving and zooming.
- Move away from a landmark to compare current visibility with retained discovery.
- Look around to test compass headings, compact distances, and edge clamping.
- Place both ping types and watch their map markers, beacons, and expiration.
- In listen-server play, inspect remote-player markers, server-controlled station travel, and replicated enemy patrol.

For implementation examples, inspect `PC_Demo`, `AC_Demo_MapSystem`, the demo capture Blueprints, `DA_DemoLandmarkIcon`, and the native `Demo/` source. Use the [generic component](maps-and-captures.md) when adding navigation to your own controller and HUD.

## Companion Windows application

`WorldNavigationToolkitDemo-Windows.zip` is a separate application distribution. Extract the entire folder and run **`NavigationShowcaseDemo.exe`**. Keep its Engine and game-data folders beside the launcher. It requires Windows x64, DX12 / Shader Model 6 graphics, and the Microsoft Visual C++ runtime; the x64 runtime installer is supplied at `Engine/Extras/Redist/en-us/vc_redist.x64.exe` in that distribution.

The frontend offers **Play Solo**, **Host Multiplayer**, **Join by Address**, and **Leave Session**. Host one instance and join `127.0.0.1:7777` from a second instance for a local test. `Esc` closes an open map or opens/resumes the application menu. Its controls panel can be shown or hidden.

The frontend and application module are outside the plugin source archive. The site [downloads page](downloads.md) supplies documentation; it does not distribute the plugin or the Windows application.

For network requirements and validation limits, see [multiplayer](multiplayer.md) and [support scope](known-limitations.md).
