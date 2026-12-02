---
title: Support scope and limitations
---

# Support scope and limitations

This page describes **World Navigation Toolkit 1.0.0** and the separately distributed companion Windows application.

| Area | Release scope |
| --- | --- |
| Engine/platform | Tested with UE 5.8.4 on Win64; other versions/platforms unvalidated |
| Source build | Compatible Unreal C++ toolchain required; descriptor targets Win64 |
| Multiplayer | Replicated pings and remote-player examples; your game supplies networked gameplay |
| Player count | Companion session configured for four; packaged host/client validation used two instances on one PC |
| Online services | LAN/direct IP; no matchmaking, Steam/EOS integration, NAT relay, or automatic LAN browser |
| Dedicated server | No packaged dedicated server supplied |
| Exploration | Local runtime textures/discovery; team synchronization and save/load require integration |
| Visibility | Supplied reveal region is radial; obstacle-aware line of sight requires integration |
| Proxy generation | Builds from supplied room/corridor specifications; no arbitrary-level architecture inference |
| Gameplay examples | Navigation/marker examples, not complete quest, inventory, commerce, or combat systems |
| Generic UI setup | Base map component requires your local HUD to create and place the minimap |
| Style replication | Arbitrary brush/tint/compass styling requires consistent peer initialization or project replication |
| Companion application | Separate frontend/module; Windows x64, DX12 / Shader Model 6, VC++ runtime |
| Promotional content | Polyart and Synty assets excluded from the plugin |

`ExploredOnly` and `HiddenWhenUnexplored` currently share the marker-discovery gate. The viewport ping cooldown applies to `TrySpawnPingAtCursor`; direct world-location requests need project-specific rate controls. The generic ping actor also needs explicit icon-tag/profile setup. See [fog](fog-and-discovery.md), [pings](pings.md), and [troubleshooting](troubleshooting.md).

The release verification is recorded publisher evidence, not a fresh Unreal test performed by building this documentation site. Review [release verification](release-verification.md) for the exact tested configurations and historical check counts.
