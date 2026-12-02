---
sidebar_label: "Materials and variables"
---

# Materials and their variables

[Manual index](overview.md) · [Appearance recipes](appearance-recipes.md) · [All assets and instance overrides](materials/asset-catalog.md)

## Choose the correct material

| Role | Canonical asset under /StylizedLiquidToolkit | Actual domain / blend | Complete variable table |
| --- | --- | --- | --- |
| UMG liquid | `UI/Materials/MI_UI_Liquid_Stat` | UI / Translucent | [UI: 112 parameters](materials/ui.md) |
| Legacy UI/breakdown graph | `UI/Materials/M_UI_Liquid_Master` | UI / Translucent | [Legacy UI: 112 parameters](materials/ui-legacy.md) |
| World liquid body | `LiquidMaterials/M_Liquid_Body` | Surface / Masked | [Body: 73 parameters](materials/body.md) |
| World liquid cap | `LiquidMaterials/M_Liquid_Surface` | Surface / Translucent | [Surface: 61 parameters](materials/surface.md) |
| Glass shell | `LiquidMaterials/M_GlassShell` | Surface / Translucent | [Glass: 9 parameters](materials/glass.md) |
| Prebuilt see-through body | `LiquidMaterials/TranslucentFlasks/M_Liquid_Body_Translucent` | Surface / Translucent | [Translucent body: 72 parameters](materials/translucent-body.md) |
| Niagara bubble sprite | `FX/M_LiquidBubble` | Surface / Translucent | [Particle clipping: 2 parameters](materials/niagara.md) |
| Prebuilt see-through cap | `LiquidMaterials/TranslucentFlasks/M_Liquid_Surface_Translucent` | Surface / Translucent | [Translucent surface: 51 parameters](materials/translucent-surface.md) |

Asset prefixes do not reliably indicate class in this pack: `MI_UI_Liquid_Stat`, `MI_UI_Liquid_Potion_Stat`, and some UI demonstrations are Materials. The [catalog](materials/asset-catalog.md) lists actual classes, parents, and instance overrides for all 57 core assets, including widget passthrough and fixed flask-shell materials.

## Read the tables

Every row uses the exact exposed shader name, type, stored asset default, control ownership, and a practical meaning. Defaults were exported directly from the 1.0.1 assets. Floats are rounded for readability; [MaterialInventory.json](pathname:///downloads/stylized-liquid-toolkit/MaterialInventory.json) preserves the full exported values, effective instance values, override flags, asset paths, graph domain/blend settings, profile rows, and available expression metadata. Vector values show RGBA, including parameters used as XYZ direction/position vectors. Colors can use HDR values above 1.

**Appearance** controls belong in your Material Instance. **Runtime** controls are updated by gameplay presentation; direct edits can be overwritten. **Profile/runtime** controls come from geometry and fill presentation. Times are seconds, fill/strength inputs normally use 0..1, UV controls are dimensionless, and world range/plane values use body-local units unless explicitly stated otherwise. The exact tables provide parameter-specific guidance; these suggested ranges are not hard clamps on every shader input.

Stored preview defaults are not gameplay recommendations. For example, the UI master's DamageStrength is 10 and RefillStrength is 1; the standard body's DisruptionStrength is 10 and FillTransitionSeconds is 5. Initialize via a real widget/actor sample rather than treating preview strengths as real damage.

## Material Instance workflow

1. Create a Material Instance of the appropriate master in your game's content. For a preset, duplicate the shipped instance so its overrides are retained.
2. Enable only the overrides you intend to author. Start with colors/textures and conservative motion settings.
3. For UI, assign it to the LiquidImage Brush. For world containers, assign body/surface/glass instances to your copied profile row.
4. At runtime get the active MID from the widget/actor integration and reuse it. Changing a Content Browser instance does not necessarily replace an already-created MID or update another profile.
5. Verify 0, low, medium, near-full, and full states, including damage/refill and your pause/network use case.

## Important naming and behavior differences

- The recommended UI material and standard surface use **DamageStrength**; body and legacy `M_UI_Liquid_Master`/Breakdown graphs use **DisruptionStrength** and the exact spelling **DiscruptionResponseScale**. Native external-event mapping has a documented body limitation. Prefer the recommended UI graph for the widget's default parameter names.
- The world cap has **no FillAmount**. The actor drives its height with a transform; the body clips with fill/plane inputs.
- UI FillDelta, CurrentValue, and MaximumValue are optional native writes for custom shaders, **not shipped exposed parameters**.
- There is no shared FoamIntensity. UI uses FoamWidth and CapFace/CapRim controls; the surface uses FaceFoamIntensity/EdgeFoamIntensity.
- Prebuilt translucent graphs omit newer plane/slosh controls. [Translucent flasks](translucent-flasks.md) explains the separate generator and output location.
- Shipped Time nodes use game time. The current UI event writer uses real time; world network events convert server event age to local world time. Align clocks when customizing envelopes.

For step-by-step changes see [Appearance recipes](appearance-recipes.md). For shape fitting use [Container profiles](container-profiles.md); for physical plane controls use [Physics-responsive slosh](physics-responsive-slosh.md).

## Bubble mode owns the shader bubble layers

For a world flask, LiquidBubbles manages `AmbientBubbleOpacity` and `RecoveryBubbleOpacity` on the active body/surface MIDs. Off and Niagara suppress both; Material restores the saved values. Change ambient strength through `SetMaterialBubbleOpacity` when using the selector. Author `BubbleColor`, `BubbleBrightnessBoost`, `BubbleThreshold`, and `BubblePatternSoftness` in the liquid material to improve material-bubble visibility without changing `LiquidBodyOpacity` or `LiquidSurfaceOpacity`.

The component's Niagara **Bubble Color** is a particle setting, separate from the liquid shader's `BubbleColor` parameter. `BubblePlaneNormalWS` and `BubblePlaneOriginWS` belong to the particle material and are runtime world-space clipping inputs. They are included in the 188-name core reference and are not appearance controls.
