---
title: API reference
description: Public Blueprint and C++ entry points for WorldNavigationToolkitRuntime.
---

# API reference

This reference covers the main public integration points in **`WorldNavigationToolkitRuntime` 1.0.0**. Header paths are relative to `Source/WorldNavigationToolkitRuntime/Public/`. Your installed headers are the complete signature reference.

## C++ project dependency

Add the runtime module to your game's `.Build.cs` dependencies. Use a public dependency when your public headers expose toolkit types; otherwise a private dependency can suffice.

```cpp
PublicDependencyModuleNames.Add("WorldNavigationToolkitRuntime");
```

For example, inside a function with a valid local PlayerController:

```cpp
#include "Components/MapSystemComponent.h"
#include "GameFramework/PlayerController.h"

void OpenNavigationMap(APlayerController* PlayerController)
{
    if (!PlayerController || !PlayerController->IsLocalController())
    {
        return;
    }

    if (UMapSystemComponent* Maps =
        PlayerController->FindComponentByClass<UMapSystemComponent>())
    {
        Maps->ToggleFullscreenMap();
    }
}
```

## Maps and capture actors

| Type / header | Main exposed functions |
| --- | --- |
| `UMapSystemComponent` · `Components/MapSystemComponent.h` | `GetMiniMapCaptureActor`, `GetFullscreenMapCaptureActor`, `ToggleFullscreenMap`, `IsFullscreenMapOpen`, `ToggleMap`, `TrySpawnPingAtCursor`, `RequestPingAtWorldLocation`, `GetHitResultAtScreenPosition`, `GetHitResultAtViewportCenter` |
| `AMapCaptureActor` · `Captures/MapCaptureActor.h` | `WorldToMapUV`, `MapUVToWorld` |
| `AMiniMapCaptureActor` · `Captures/MiniMapCaptureActor.h` | `SetTargetPawn`, `GetTargetPawn`, `GetRenderTarget`, `GetMapCenterWorld`, `GetCurrentOrthoWidth`, `SetZoom`, `RefreshShowOnlyList`, `GetShowOnlyPrimitiveCount` |
| `AFullScreenMapCaptureActor` · `Captures/FullScreenMapCaptureActor.h` | Corresponding target, render-target, center, zoom, and show-only-list functions |
| `UMiniMapWidget` · `UI/MiniMapWidget.h` | `SetCaptureActor`, `ResolveCaptureActorFromOwningPlayer`, `ForceRebuildIcons`, `ZoomIn`, `ZoomOut` |
| `UFullScreenMapWidget` · `UI/FullScreenMapWidget.h` | `SetCaptureActor`, `ResolveCaptureActorFromOwningPlayer`, `RebuildIcons`, `ZoomIn`, `ZoomOut`, `TryMapLocalToWorld`, `TryScreenPositionToWorldOnMap`, `HandleMapClickedAtScreenPosition` |

`ServerSpawnPing` is a reliable server RPC on `UMapSystemComponent`; normal gameplay callers use the public placement methods. See [pings](pings.md) for placement semantics and cooldown scope.

## Marker data and interfaces

| Type / header | Main integration points |
| --- | --- |
| `UMapIconComponent` · `Components/MapIconComponent.h` | `SetIconTag`, `GetIconTag`, `SetIconProfile`, `GetIconProfile`, `HasValidIconProfile`, `GetTrackedWorldLocation`, `SetMarkerActive`, `GetMarkerState`, `IsVisibleForCapture`, `SetDiscovered`, `IsDiscovered`, `GetFogVisibilityPolicy`, lifetime/style queries |
| `UMapIconProfileAsset`, `FMapIconProfile` · `Data/MapIconProfile.h` | Saved `IconTag` / `IconProfile` asset and brush/style data |
| `IMapMarkerStateSource` · `Data/MapIconProfile.h` | Blueprint-native `GetMapMarkerState` event on the owning actor |
| `IMapLifetimeSource` · `Data/MapIconProfile.h` | Blueprint-native `GetMapLifetimeRemainingRatio` event |
| `IMapIconInterface` · `Data/MapIconProfile.h` | Blueprint-native `GetIconTag` event |
| `UMiniMapSubsystem` · `System/MapSubsystem.h` | `GetRegisteredIcons`, `GetIconProfileForTag`, icon/proxy registration and queries; `OnRegistryChanged` / `OnProxyRegistryChanged` delegates |

`SetIconProfile` takes an `FMapIconProfile&` in C++; pass an lvalue. `SetIconTag` clears the cached profile. See [markers and profiles](markers-and-profiles.md) for configuration order and visibility states.

## Fog

The minimap capture exposes `RevealExploredWorldLocation`, `UpdateVisibleWorldLocation`, `IsWorldLocationCurrentlyVisible`, `GetExploredFogRenderTarget`, and `GetVisibleFogRenderTarget`. The fullscreen capture also exposes reveal/update/visibility functions, while the supplied fullscreen widget consumes the minimap's local fog data.

## Compass

| Type / header | Main integration points |
| --- | --- |
| `UCompassComponent` · `Compass/Components/CompassComponent.h` | `GetCurrentViewYaw`, `GetVisibleMarkers`, `RegisterMarker`, `UnregisterMarker` |
| `FCompassMarkerViewData` · same header | `Marker`, `RelativeAngleDeg`, `NormalizedOffset`, `Distance`, `bIsBehind`, `bIsClamped`, `bIsVisible`, `Lane` |
| `UCompassMarkerComponent` · `Compass/Components/CompassMarkerComponent.h` | `GetMarkerWorldLocation`, `IsMarkerEnabled`, editable presentation fields |
| `UCompassWidget` · `Compass/UI/CompassWidget.h` | Native owner resolution and marker/cardinal rendering; configurable widget and lane styles |

## Proxies and pings

| Type / header | Main integration points |
| --- | --- |
| `UMapProxyComponent` · `Proxies/MapProxyComponent.h` | `GetProxyPrimitiveComponents`, `IsProxyEnabled` |
| `AMapProxyActor` · `Proxies/MapProxyActor.h` | Actor form of registered proxy geometry |
| `AMapAutoProxyActor` · `Proxies/MapAutoProxyActor.h` | `BuildFromRoomAndCorridorSpecs`, `AddRoomProxy`, `AddCorridorProxy`, `ClearGeneratedProxyMeshes`; room/corridor specification structs |
| `APingMarkerActor` · `Pings/PingMarkerActor.h` | `InitializePing`, `GetRemainingLifetimeRatio`; implements `IMapLifetimeSource` |
| `UMapSettings` · `Settings/MapSettings.h` | Project capture/ping defaults in the Aelichor config hierarchy |

The public `Demo/` classes demonstrate complete showcase behavior. See [showcase](showcase.md) and [release verification](release-verification.md) for their scope.
