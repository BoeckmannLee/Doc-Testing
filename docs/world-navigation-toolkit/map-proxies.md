---
title: Map proxies
description: Supply simplified capture geometry and generate room/corridor proxies from specifications.
---

# Map proxies

Proxy geometry gives the map a readable representation of the level. It is separate from the UMG markers drawn over the captured image.

## Register geometry

Use `AMapProxyActor` or add `UMapProxyComponent` to an actor containing the simplified primitives you want a capture to draw. The component registers with the world's minimap subsystem during play and unregisters when it ends.

| Component field | Default | Purpose |
| --- | --- | --- |
| `bEnabled` | `true` | Enable proxy collection |
| `bIncludeChildActors` | `true` | Include child-actor geometry |
| `ExplicitProxyComponents` | Empty | Restrict collection to specific primitive components |

The example captures also include level actors carrying the **Actor Tag** `Capture`. Use this deliberately when you want existing geometry rather than a simplified proxy. This is separate from icon Gameplay Tags.

After adding or changing geometry, inspect **Get Show Only Primitive Count** and call **Refresh Show Only List** on the capture if necessary. If markers appear over a blank image, the marker setup may be correct while capture geometry is missing.

## Generate rooms and corridors

`AMapAutoProxyActor` creates proxy meshes from explicit room and corridor specifications. It does not inspect a level and infer its architecture.

**Room specification (`FMapRoomProxySpec`)**

| Field | Default | Meaning |
| --- | --- | --- |
| `Center` | `(0, 0, 0)` | World-space room center |
| `Size` | `(1000, 1000)` | Full world dimensions, not half extents |
| `RotationYaw` | `0` | Room rotation in degrees |
| `bGenerateWalls` | `true` | Add proxy wall bars |

**Corridor specification (`FMapCorridorProxySpec`)**

| Field | Default | Meaning |
| --- | --- | --- |
| `Start` | `(0, 0, 0)` | World-space endpoint |
| `End` | `(1000, 0, 0)` | World-space endpoint |
| `Width` | `250` | Full corridor width |

In Blueprint, build arrays with **Make Map Room Proxy Spec** / **Make Map Corridor Proxy Spec**, then call **Build From Room And Corridor Specs**. For incremental changes use **Add Room Proxy** and **Add Corridor Proxy**. Use **Clear Generated Proxy Meshes** before replacing generated geometry when needed.

Configure the actor's plane mesh, floor/wall materials, proxy height, and thickness to suit your map. Procedural generation should supply consistent specifications on each peer that needs the local map representation.
