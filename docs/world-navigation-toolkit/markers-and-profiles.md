---
title: Markers and icon profiles
description: Configure marker artwork, Gameplay Tags, anchors, style, and confirmed gameplay state.
---

# Markers and icon profiles

Use `UMapIconComponent` on actors that should appear on a map. A valid profile supplies artwork; a Gameplay Tag by itself has no image to display.

## Create a marker

1. Create and save a **Map Icon Profile Asset** (`UMapIconProfileAsset`). Inspect `Demo/DA_DemoLandmarkIcon` for a working example.
2. Assign an `IconTag` and set the profile's `Brush` to valid artwork. Optionally assign `MiniMapTexture` for a simpler minimap image while retaining the detailed fullscreen brush.
3. Add **Map Icon Component** to the actor and assign the matching icon tag.
4. Set the component's fog policy and discovery state for the behavior you want. For an initial visibility test, use **Always Visible**.
5. Play and verify the marker on both maps.

The world subsystem discovers saved profile assets through the Asset Registry. Use one saved profile per tag and ensure those assets are cooked. Unsaved profiles and duplicate tags can produce missing or unexpected artwork.

## Profile fields

These are `FMapIconProfile` defaults; component constructors and Blueprint defaults can differ.

| Field | Default | Purpose |
| --- | --- | --- |
| `Brush` / `MiniMapTexture` | Empty / none | Fullscreen artwork and optional small-screen texture |
| `DrawSize` | `16 × 16` | Icon dimensions |
| `ZOrder` | `0` | Draw order |
| `bClampToEdge` | `false` | Clamp off-map markers |
| `bOnlyVisibleWithinRange` | `false` | Range-based presentation flag |
| `BaseOpacity` / `BaseScale` | `1` / `1` | Base visibility and scale |
| `BaseTint` / `Brightness` | White / `1` | Color and brightness |
| `bPulseWhenCurrentlyVisible` | `false` | Enable visible-state pulse |
| `PulseAmplitude` / `PulseSpeed` | `0.08` / `5` | Pulse styling |
| `bTreatAsObjective` | `false` | Objective presentation flag |
| `bUseOutline` / `OutlineTint` / `OutlineScale` | `true` / black / `1.2` | Outline styling |
| `FogVisibilityPolicy` | `AlwaysVisible` | Profile's fog-policy value |

The component also exposes style, clamping, range, and fog controls used during rendering. A new native `UMapIconComponent` starts with **VisibleOnly** and `bDiscovered=false` in its constructor. Configure the component explicitly rather than assuming the profile's field defaults determine every visibility decision.

## Position and per-actor controls

| Component field | Use |
| --- | --- |
| `MarkerAnchor`, `MarkerAnchorSocket` | Track a component or socket on the actor |
| `WorldOffset` | Offset the tracked anchor in world space |
| `bUseExplicitWorldLocation`, `ExplicitWorldLocation` | Track a supplied world position |
| `OverrideDrawSize`, `ZOrder` | Per-actor size and draw order |
| `bRotateWithActorYaw` | Rotate the marker with its actor |
| `bOnlyVisibleWithinRange`, `VisibleRange` | Limit range; native range value is `3000` |
| `bHiddenIfOwnerHidden` | Hide with the actor; defaults to `true` |
| `bTreatAsPlayer` | Use the dedicated local player arrow while preserving remote-player markers |

Use **Set Icon Tag** and **Set Icon Profile** for runtime setup. Changing the tag clears the cached profile; assign the tag before a direct profile. After late profile changes, rebuild the minimap/fullscreen icons with `ForceRebuildIcons` / `RebuildIcons` when needed.

## Drive visibility from gameplay

Implement **Map Marker State Source** on the owning actor and return the confirmed state from **Get Map Marker State**:

| State | Supplied map visibility behavior |
| --- | --- |
| `Available`, `Active` | Eligible, subject to normal range, ownership, and fog checks |
| `Completed`, `Depleted`, `Disabled` | Hidden |

Actors without the interface default to `Available`. **Set Marker Active(false)** disables and unregisters a marker; enabling it registers it again. Your quest, merchant, inventory, or combat system decides the state. See [fog and discovery](fog-and-discovery.md) for discovery policies and [multiplayer](multiplayer.md) for replication responsibilities.
