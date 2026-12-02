---
title: Pings
description: Place normal and danger pings from the viewport or a fullscreen map.
---

# Pings

Normal and danger ping requests travel through the owning PlayerController's replicated map component. The server creates the ping actor and controls its lifetime.

## Choose the placement method

| Entry point | Input | Behavior |
| --- | --- | --- |
| `TrySpawnPingAtCursor` | `bDangerPing` | Traces from the **viewport center** despite its historical function name |
| `RequestPingAtWorldLocation` | World position, `bDangerPing` | Requests a ping at a supplied position |
| `HandleMapClickedAtScreenPosition` | Screen position, `bDangerPing` | Fullscreen widget converts a map click into a placement request |

The viewport trace uses the Visibility channel, ignores the local pawn, and extends `50000` world units. Aim at blocking geometry. The supplied fullscreen map uses left click for normal and right click for danger.

The component's viewport-center path has a local `PingCooldown` of `0.35` seconds. `RequestPingAtWorldLocation` does not apply that local cooldown. Add server-side rate limits and validation to match your game's rules when extending the request path.

## Tags and presentation

The native Gameplay Tags are:

```text
Map.Icon.Ping.Normal
Map.Icon.Ping.Danger
```

Configure **Ping Marker Class** and **Danger Ping Marker Class** in [project settings](settings.md). Use subclasses of `APingMarkerActor` with artwork/effects appropriate for your game. Inspect `UWNTShowcaseMapSystem` and `AWNTShowcasePing` for the included normal/danger map, compass, and beacon presentation.

For a custom generic ping class, configure its map icon tag and profile consistently on each peer. The base `APingMarkerActor::InitializePing` accepts `InPingTag` but does not itself assign that tag to its icon component in 1.0.0. The showcase explicitly sets the icon tag and uses the replicated tag to style danger pings.

## Lifetime and replacement

The supplied map component keeps **one active ping per player**. A new request destroys that player's previous ping. The component passes an **eight-second lifetime** to `InitializePing`; changing the ping actor's `DefaultLifetime` alone does not change that component call.

Ping location, owning PlayerState, and server expiration time are replicated. The map icon tag is replicated by `UMapIconComponent`. A ping can expose its remaining fraction through `IMapLifetimeSource`, which the supplied widgets use for lifetime presentation.

The supplied spawn path offsets the ping actor `1000` units above the requested world position for its beacon/effect presentation. Inspect that path before adapting it to an alternate visual or ground marker.

For host/client setup and peer-consistent styles, continue with [multiplayer](multiplayer.md).
