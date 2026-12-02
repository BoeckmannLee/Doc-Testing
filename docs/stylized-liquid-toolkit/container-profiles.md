---
sidebar_label: "Container profiles"
---

# Container profiles and custom vessels

[Manual index](overview.md) · [World-space containers](world-space-containers.md) · [Profile catalog](profile-catalog.md)

## Create a profile

Duplicate `/StylizedLiquidToolkit/Data/DT_FlaskVisuals` into your game content, or create a Data Table using **FlaskVisualDataRow** (`FFlaskVisualDataRow`). Duplicate a similar existing row and give it a unique row name. Assign your table and row in a BP_Flask child's Class Defaults.

| Row field | What to author |
| --- | --- |
| `FlaskMesh` | Vessel/body geometry used by the shipped Blueprint |
| `SurfaceMesh` | A matched, subdivided cap whose positive local Z faces up |
| `GlassMaterial` | Shell material; separate from liquid opacity |
| `LiquidBodyMaterial` | Masked body instance, or a deliberately compatible translucent variant |
| `LiquidSurfaceMaterial` | Matching top-surface instance |
| `BubbleVolume` | Baked interior asset for Niagara; must match this profile's liquid mesh section and height range |
| `LiquidMaterialSlotIndex` | Body liquid slot index; default 0 |
| `LiquidMinZ`, `LiquidMaxZ` | Usable fill range in body-local units; MaxZ must exceed MinZ |
| `SurfaceScaleCurve` | Curve Table with a row named **XYScale**, sampled by displayed fill |
| `SurfaceCenterOffset` | Local XY center offset for the cap; default (0, 0) |
| `SurfaceRelativeRotation` | Authored cap alignment; keep a horizontal cap, use yaw for outline alignment |
| `SurfaceHideAtOrAboveFill` | Hide cap at/above this normalized fill; default 0.98 |
| `SurfaceOverlapFriction` | Legacy overlap amount; default 0.003, applied downward by the upright path |
| `bOverridePhysicalSlosh` | Use this row's slosh settings instead of component defaults |
| `PhysicalSlosh` | Tilt/spring/headroom settings documented in the slosh guide |

The single `XYScale` channel scales the matched outline; the shipped Blueprint does not read independent X/Y curves and does not implement profile morph targets. Different shapes at different heights require a carefully matched cap/profile or a custom geometry/presentation extension.

## Author the geometry and curve

1. Start from a vessel with consistent local orientation and known origin. Measure the lowest usable liquid plane and highest usable plane on the **liquid body geometry**, not the actor's world location. Put those values in MinZ/MaxZ.
2. Make a cap matching the inside footprint, centered on its intended plane, with positive local Z up. Provide enough vertices for wave displacement. Preserve sensible UVs: the shipped surface's edge-lock mask uses the UV perimeter.
3. Create or duplicate a Curve Table. Add the **XYScale** row. The input is normalized displayed fill, with 0 at MinZ and 1 at MaxZ. The output is a dimensionless scale relative to the authored cap footprint; it is not a world-space radius.
4. For a constant-section vessel, begin with a constant scale of 1. For a taper, sample the actual interior width at several fills and divide it by the authored cap's matching width. Add keys where the profile changes, then check interpolation between keys.
5. Use `SurfaceCenterOffset` for a fixed off-center footprint. A changing center or outline cannot be solved by a single fixed offset and uniform XY scale; extend the presentation if that is required.
6. Assign the row to a child actor, compile, and test 0, 0.1, 0.25, 0.5, 0.75, 0.95, and 1 fill. Check the seam from several camera angles, with waves disabled first, then enabled. Use only a small overlap to hide precision seams.

The shipped `SM_Potion_1` row is a useful baseline: MinZ = -17.0539, MaxZ = 19.8572, center = (0, 0), matching `SM_Potion_Surface_1`, and `CT_Potion_1_SurfaceScale`. Those dimensions belong to that mesh and must be remeasured for another mesh. The [profile catalog](profile-catalog.md) records all shipped selections.

## Add slosh after upright fill fits

Add `StylizedLiquidSloshComponent` to the child. Use uniform positive scale; test conservative tilt at every fill. Set Override Physical Slosh only if this profile needs different limits. `SurfaceRadius=0` derives bounds; a conservative explicit radius can improve headroom limits on unusual meshes.

The solver fits a plane to a matched footprint. A tapered vessel's true tilted cross-section may differ, so lower MaxTiltDegrees and leave a safety margin. No pouring, inversion, exact volume conservation, runtime remeshing, or arbitrary changing cross-section is implemented. The [slosh guide](physics-responsive-slosh.md) gives the complete settings and material contract.

## Bubble interiors

`FFlaskVisualDataRow.BubbleVolume` references a baked `UStylizedLiquidBubbleVolume`. The current catalog contains 22 original, 2 translucent, and 22 Niagara profile rows. All three core tables include their volume references in the [profile catalog](profile-catalog.md).

1. Finish upright geometry, liquid material slot, MinZ/MaxZ, and center settings before baking.
2. Stop PIE and run `StylizedLiquid.BuildBubbleVolumes` in the editor console with the relevant plugin content writable. Inspect the Output Log for `NIAGARA_BUBBLE_VOLUMES_BUILT` and any failed profiles, then save the resulting assets.
3. The shipped builder scans FlaskVisualDataRow tables only under `/StylizedLiquidToolkit/` and `/StylizedLiquidToolkitDemo/`; it does not scan arbitrary `/Game/` tables. For a custom project-owned table, extend the editor builder's root filter/bake workflow or author a supported plugin table and transfer the matching baked volume reference. A copied row can retain its existing volume when its geometry and liquid section/range are unchanged.
4. Re-bake after changing mesh geometry, liquid section, or usable height range, and recheck center/scale alignment. Test at low, middle, and high fill while moving the flask. A missing or mismatched volume cannot be repaired by increasing spawn rate.

The distance grid constrains bubble centers and radius against the walls; the runtime rendered plane and particle material clip against the liquid surface. A profile without a valid baked volume emits no Niagara bubbles. See [Niagara bubbles](niagara-bubbles.md).
