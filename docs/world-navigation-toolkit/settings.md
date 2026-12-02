---
title: Settings reference
description: Project defaults, capture fields, map widgets, and configuration file ownership.
---

# Settings reference

Open **Project Settings > Plugins > World Navigation Toolkit** for the shared class defaults. Set component and widget defaults in your configured Blueprints.

## Project defaults

`UMapSettings` declares four soft class references. Its native constructor does not assign example asset paths.

| Property | Class | Purpose |
| --- | --- | --- |
| `MiniMapClass` | `AMiniMapCaptureActor` subclass | Default minimap capture |
| `FullScreenMapClass` | `AFullScreenMapCaptureActor` subclass | Default fullscreen capture |
| `PingMarkerClass` | `APingMarkerActor` subclass | Normal ping presentation |
| `DangerPingMarkerClass` | `APingMarkerActor` subclass | Danger ping presentation |

The settings class uses **`Config=Aelichor`** with section `[/Script/WorldNavigationToolkitRuntime.MapSettings]`. Project defaults are saved in the Aelichor configuration hierarchy, normally `Config/DefaultAelichor.ini`. Use the editor settings to select valid class references.

`Config/DefaultWorldNavigationToolkit.ini` supplied with the plugin contains compatibility redirects. Preserve those when migrating existing content; it is a different role from the project setting values.

## Map component

| Property | Purpose |
| --- | --- |
| `MiniMapCaptureActorClass` | Component-specific minimap capture override |
| `FullscreenMapCaptureActorClass` | Component-specific fullscreen capture override |
| `MiniMapWidgetClass` | Class used by your HUD or a derived component to create the minimap |
| `FullscreenMapWidgetClass` | Activatable class created by `ToggleFullscreenMap` |
| `PingCooldown` | Local viewport-ping cooldown, native default `0.35` seconds |

Capture-class resolution is **component override → project default → native capture class**. The base component requires a PlayerController owner. Setting `MiniMapWidgetClass` on the base component still requires [HUD creation and placement](maps-and-captures.md#create-the-minimap-in-your-hud).

## Capture defaults

These header defaults apply to both native capture classes unless stated otherwise. Blueprint examples can override them.

| Field | Default | Purpose |
| --- | --- | --- |
| `RenderTargetSize` | `512` | Runtime map texture resolution |
| `CaptureHeight` | `3500` | Capture height above the followed target |
| `OrthoWidth` | `5000` | World-space view width |
| `bNorthUp` | `true` | North-up orientation setting |
| `FollowInterpSpeed` | `12` | Target-follow interpolation setting |
| `bCaptureEveryFrame` | `true` | Continuous capture setting |
| `bUseProxyShowOnlyCapture` | `true` | Use registered/tagged capture geometry |
| `MaxViewDistanceOverride` | `10000` | Capture view-distance setting |

Fog settings are covered in [fog and discovery](fog-and-discovery.md). Increasing capture/fog resolution increases local rendering cost; verify performance in your own game.

## Map widget defaults

| Property | Minimap | Fullscreen |
| --- | --- | --- |
| Pixel size field | `MiniMapPixelSize=220` | `MapPixelSize=900` |
| `EdgePadding` | `10` | `20` |
| `ZoomStepMultiplier` | `0.9` | `0.85` |
| `ActivatedMapOrthoWidth` | — | `20000` |

Retain required widget names, composite materials, and owning-player setup when creating your own skin. See [maps and captures](maps-and-captures.md#customize-the-widgets), [marker fields](markers-and-profiles.md), and [compass fields](compass.md).
