---
title: Maps and captures
description: Add the minimap and fullscreen map to your PlayerController and HUD.
---

# Maps and captures

Map navigation has three parts: a `MapSystemComponent` on the PlayerController, local capture actors that render map geometry, and UMG widgets that display the map and markers.

## Add the map component

1. Add `/WorldNavigationToolkit/Player/Component/AC_MapSystem` to your PlayerController Blueprint, or derive a configured component from `UMapSystemComponent`.
2. Set `MiniMapCaptureActorClass` and `FullscreenMapCaptureActorClass` to your configured capture Blueprints. The generic examples are under `/WorldNavigationToolkit/Actors`.
3. Set `MiniMapWidgetClass` and `FullscreenMapWidgetClass` to your chosen widgets. Start with `UW_MiniMapSimple` and `UW_FullScreenMapSimple` under `UI/Examples/MapsSimple`.
4. Save and compile the Blueprint.

The component must be owned by a PlayerController. It creates captures only for a local controller and retargets them when the possessed pawn changes. Capture-class component overrides take precedence over [project defaults](settings.md).

## Create the minimap in your HUD

The base map component does not create and lay out a minimap widget. In your local HUD or UI initialization, after the map component has begun play:

1. Check that the PlayerController is local.
2. **Create Widget** with your minimap class and that controller as **Owning Player**.
3. Call the widget's **Set Capture Actor** with the map component's **Get Mini Map Capture Actor** result.
4. Add the widget to the player screen, then choose anchors, alignment, size, and position for your HUD.

Keep a reference for zoom and refresh calls. `UWNTShowcaseMapSystem::BeginPlay` demonstrates this setup, including upper-right placement. If your HUD initializes earlier than the component, defer binding until `GetMiniMapCaptureActor` is valid.

## Open the fullscreen map

Route your input action to **Toggle Fullscreen Map** on the component. It creates the configured activatable widget for the local controller, adds it to the player screen, and activates it. Toggling again deactivates and removes it. **Is Fullscreen Map Open** reports its activation state.

The supplied fullscreen widget resolves its capture from the owning player's map component. Custom widgets must preserve that ownership and binding. `ToggleMap` is also exposed as an alias for `ToggleFullscreenMap`.

## Supply geometry for the capture

The example captures use a show-only list. Actors with the **Actor Tag** `Capture` and primitives registered through map proxies provide the geometry. `Capture` is an actor tag, separate from the Gameplay Tags used for icons.

An actor's `MapIconComponent` adds its marker; it does not make the actor's mesh appear in the capture. Use [proxy geometry](map-proxies.md) or deliberately include suitable level geometry. Call **Refresh Show Only List** when diagnosing changes and **Get Show Only Primitive Count** to check whether there is geometry to draw.

## Zoom and orientation

Both map widgets expose **Zoom In** and **Zoom Out**. Both capture actors expose **Set Zoom**, which takes an orthographic world width: smaller widths show a closer view. Use [capture settings](settings.md#capture-defaults) to adjust resolution, height, north-up orientation, and follow interpolation.

The fullscreen widget's `ActivatedMapOrthoWidth` defaults to `20000`. Start with the supplied materials and bindings when changing your map's scale.

## Customize the widgets

Derive from or duplicate the simple examples into your project's content. Preserve the required bindings:

| Native widget | Required named widgets | Optional bindings |
| --- | --- | --- |
| `UMiniMapWidget` | `MapImage` (`Image`), `IconCanvas` (`CanvasPanel`) | `PlayerArrow` |
| `UFullScreenMapWidget` | `MapImage` (`Image`), `IconCanvas` (`CanvasPanel`) | `PlayerArrow` (`Image`), `ZoomText` (`TextBlock`) |

Retain the composite map material and relevant ping widget class. Keep the image and icon canvas aligned when changing padding or nesting. Use `WorldToMapUV` / `MapUVToWorld` and the fullscreen widget's conversion helpers for custom overlays and click placement; see [API reference](api-reference.md).

Verify your HUD at the resolutions and DPI scales you intend to support. The showcase's responsive compass spacing is one example of fitting navigation into a complete HUD.
