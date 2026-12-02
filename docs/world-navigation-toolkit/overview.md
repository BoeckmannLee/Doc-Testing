---
title: World Navigation Toolkit
sidebar_label: World Navigation Toolkit
slug: /world-navigation-toolkit
description: Minimap, fullscreen map, compass, exploration fog, and multiplayer ping documentation for Unreal Engine.
---

# World Navigation Toolkit

**Version 1.0.0 · Unreal Engine 5.8 · Windows x64**  
Tested with **Unreal Engine 5.8.4**.

Build minimaps, fullscreen maps, compass navigation, exploration fog, and multiplayer pings with a C++ plugin that exposes components and functions to Blueprints. Use icon profiles and Gameplay Tags to present players, objectives, merchants, enemies, and landmarks.

Start with the [quick start](quick-start.md), integrate [maps into your HUD](maps-and-captures.md), or [download the offline manual](downloads.md).

![The included navigation lab with a central hub and four color-coded stations.](/img/world-navigation-toolkit/showcase-lab.png)

## What you can build

| Feature | Guide |
| --- | --- |
| Live minimap and fullscreen captures, zoom, and map-click placement | [Maps and captures](maps-and-captures.md) |
| Heading bar, marker lanes, distances, and edge clamping | [Compass](compass.md) |
| Tag-based artwork, styling, anchors, and gameplay-driven visibility | [Markers and icon profiles](markers-and-profiles.md) |
| Current visibility and persistent discovery during a local capture's lifetime | [Fog and discovery](fog-and-discovery.md) |
| Simplified geometry, including room/corridor specifications | [Map proxies](map-proxies.md) |
| Server-created normal/danger pings and remote-player examples | [Pings](pings.md) and [multiplayer](multiplayer.md) |

## Included in the plugin

- One runtime module, `WorldNavigationToolkitRuntime`, with native source and build rules.
- Map and compass components, capture actors, native widget classes, and simple UMG examples.
- Icon profile assets, fog materials, proxy tools, and replicated ping examples.
- `L_NavigationShowcase`, a self-contained lab with landmark, merchant, quest, enemy, and player marker examples.
- Unreal template character, animation, and input assets used by the showcase.

The [companion Windows application](showcase.md#companion-windows-application) is a separate distribution. Its host/join frontend is outside the source plugin. The Polyart environment and Synty artwork seen in promotional footage are excluded; see [asset notices](asset-notices.md).

## Choose your starting point

1. **Try the included level:** follow [installation and quick start](quick-start.md), then explore the [showcase controls](showcase.md).
2. **Add navigation to your game:** use the generic `AC_MapSystem` component and [HUD integration guide](maps-and-captures.md), then configure your own artwork and capture geometry.
3. **Extend the native integration:** see [settings](settings.md), [API reference](api-reference.md), and [packaging](packaging.md).

This release was validated on Windows x64 with UE 5.8.4. Exploration is local, and your project supplies gameplay systems and networking. See [support scope](known-limitations.md) and [release verification](release-verification.md) for precise limits.
