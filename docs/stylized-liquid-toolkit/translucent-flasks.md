---
sidebar_label: "Translucent flasks"
---

# Translucent flasks

[Manual index](overview.md) · [World containers](world-space-containers.md) · [Material reference](material-parameters.md)

## Use the shipped translucent presets

Create a BP_Flask child, set Class Defaults `VisualTable` to `/StylizedLiquidToolkit/Data/DT_FlaskVisuals_Translucent`, and choose one of that table's two rows from the row selector. The [profile catalog](profile-catalog.md) records their exact names and assets. Compile, place, and drive it using the same raw-value or normalized-fill calls as a standard flask.

The shipped translucent assets are under `/StylizedLiquidToolkit/LiquidMaterials/TranslucentFlasks`. Their body exposes `LiquidBodyOpacity`; their surface exposes `LiquidSurfaceOpacity`; both expose `TranslucentMaskClipValue`. Opacity controls are intended for 0..1. These are separate material graphs rather than a runtime blend-mode toggle on the masked body. Glass opacity remains a separate material property.

The shipped translucent graphs are snapshots with fewer controls than the current standard masters. The body lacks `UseLiquidPlane`, `LiquidPlaneNormalLocal`, and `LiquidPlaneOriginLocal`; the surface lacks the standard physical-slosh/cap-fit parameter family. **Do not assume these prebuilt variants support the current tilted-plane/slosh presentation.** Use them upright, or create and qualify updated graphs.

## Generate variants from the current masters

The core Editor module provides two console commands:

```text
StylizedLiquid.BuildTranslucentFlasks
StylizedLiquid.PlaceTranslucentFlaskDemo
```

Run the build command in the Editor with PIE stopped and the plugin content directory writable. It clones the current standard body/surface, changes the blend path to translucent, adds opacity/mask controls, disables refraction, and creates presets plus a visual table. It writes under `/StylizedLiquidToolkit/TranslucentFlasks`, **a different output folder from the prebuilt assets**. The tool guards against output-name collisions; it is not a general overwrite/update command. Inspect its Output Log and generated assets before using the placement command. Keep your authored changes in project content.

The generator's starting body/surface opacity defaults are 0.35/0.65. Its ClearBlue preset uses 0.25/0.55 with preview fill 0.45; Emerald uses 0.45/0.70 with preview fill 0.70. These generator settings are distinct from each prebuilt instance's exported values in the material reference. Generating assets in your project changes your content and should be followed by compilation and visual checks.

## Evaluate quality and performance

Test against bright and dark backgrounds, with overlapping flasks and camera motion. Translucent body/surface/glass layers can show sorting, overdraw, lighting, and seam artifacts. Changing opacity does not produce physical refraction or an exact fluid simulation. Test the masked version as a performance baseline. Generated current-master variants still need visual qualification with your geometry and slosh limits; source compatibility alone does not prove wall containment.

## Niagara showcase variants

`/StylizedLiquidToolkit/Data/DT_FlaskVisuals_Niagara` adds 22 rows matching the original vessel names, using 12 instances under `LiquidMaterials/NiagaraPresets`. These share the prebuilt translucent parents described above; they do not add missing plane/slosh controls to those graphs. The table preserves mesh, section, fill heights, surface curve, and baked bubble volume. See the [profile catalog](profile-catalog.md) and [material catalog](materials/asset-catalog.md) for exact selections and overrides.

Set LiquidBubbles to Niagara explicitly. For Material mode, adjust bubble brightness/coverage independently of body and surface opacity. The comparison uses 0.14 body opacity and 0.45 surface opacity in both flasks; the brighter Material bubbles do not come from making the liquid more opaque.
