---
title: Compass
description: Add a heading bar with marker lanes, compact distances, and edge clamping.
---

# Compass

The compass uses a component on the viewing pawn and separate marker components on tracked actors. Map icon profiles and compass marker artwork are configured separately.

## Add the local compass

1. Add **Compass Component** (`UCompassComponent`) to your player pawn.
2. Create `/WorldNavigationToolkit/UI/Examples/CompassSimple/UW_CompassSimple` with the local PlayerController as **Owning Player**.
3. Add it to the player screen and position it in your HUD.
4. Play and turn the camera. The widget resolves the owning pawn's compass component.

`VisibleHalfAngleDeg` defaults to `90`. The native component prefers camera-manager yaw, then controller yaw when enabled, and falls back to pawn orientation. `bUseCameraManagerYaw` and `bUseControllerYaw` both default to `true`.

## Mark an actor

Add **Compass Marker Component** (`UCompassMarkerComponent`) to a tracked actor and configure:

| Field | Default | Purpose |
| --- | --- | --- |
| `Icon`, `Label`, `Tint` | No icon, empty label, white | Marker presentation |
| `bEnabled` | `true` | Visibility switch |
| `Lane` | `Primary` | `Primary` or `Secondary` lane |
| `Priority` | `0` | Ordering priority |
| `bShowDistance` | `false` | Display the supplied compact distance label |
| `MaxDisplayDistance` | `0` | Distance limit; `0` is unlimited |
| `bClampToEdgeWhenOffscreen` | `true` | Retain an edge indication outside the visible span |
| `bHideWhenBehind` | `false` | Hide markers behind the viewer |
| `MarkerTypeTag` | Empty | Gameplay classification for project integrations |

The showcase configures map and compass markers together and hides the owning player's duplicate marker locally. For your own pawns, keep equivalent local-player filtering while allowing remote-player markers.

## Customize the bar

The native `UCompassWidget` requires a `MarkerCanvas` (`CanvasPanel`); `CardinalCanvas` is optional. Retain `MarkerWidgetClass` when adapting the supplied widget.

Useful style controls include `BarPadding` (`24`), primary/secondary lane offsets (`0` / `18`), marker separation (`18` pixels), and tick spacing (`15` degrees minor / `45` degrees major). Cardinals and minor ticks are enabled by default.

The showcase HUD narrows the bar to clear the upper-right minimap and hides it when space is too limited. Adapt this layout to your HUD and check target resolutions, DPI scaling, and long distance labels.

For a custom renderer, **Get Visible Markers** provides `FCompassMarkerViewData`, including relative angle, normalized offset, distance, lane, and visibility/clamping flags. See [API reference](api-reference.md).
