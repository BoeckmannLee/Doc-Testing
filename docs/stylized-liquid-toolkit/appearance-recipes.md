---
sidebar_label: "Appearance recipes"
---

# Appearance recipes

[Manual index](overview.md) · [Exact defaults and variables](material-parameters.md)

Work on Material Instances in your project's content. Change one family at a time and test at several fills. These are tuning directions, not replacements for the exported shipped defaults. The availability tables identify which parameters each material actually exposes.

## Recolor a potion

For UI, start with `LiquidColor` and `LiquidDeepColor`, then tune `LiquidGradientPower`. For a world flask, change the body's `LiquidColor`/`LiquidDeepColor` and the surface's `LiquidSurfaceColor`/`LiquidSurfaceCenterColor`. Keep foam (`FoamColor`) and bubble (`BubbleColor`) colors in the same palette. Update the profile row to use both new world instances. Glass transmittance is a separate shell treatment.

## Calm the liquid

Lower `WaveAmplitude`, then reduce the relevant wave speed (`WaveSpeed` for UI; `WaveSpeedX/Y` for the world surface). Reduce `LiquidNoiseStrength` and, where exposed, `LiquidNoiseSurfaceStrength`. Damage, recovery, and physical slosh can add their own wave boosts: lower those too if idle wave changes alone do not explain motion. `ReactiveWaveMaxAmplitude` limits the combined reactive contribution where exposed. Do not use zero softness as a general way to disable a feature.

## Tune bubbles and refill plumes

For ambient bubbles, reduce `AmbientBubbleOpacity`, then adjust `BubbleTilingX/Y`, `BubbleRiseSpeed`, and `BubbleThreshold`. Larger tiling values usually repeat the pattern more often; threshold and softness affect the extracted shape, so verify the actual texture. `BubbleSurfaceFadeDepth` is a body-specific control near the fill plane.

For recovery plumes, use `RecoveryBubbleOpacity`, `RecoveryBubbleDuration`, `RecoveryBubbleRiseSpeed`, and their tiling/offset controls. `RefillStrength` or `RecoveryBubbleStrength` is driven by the runtime for supported effects; an editor preview with a nonzero stored strength can look permanently excited until a runtime sample initializes it. Keep the texture's expected channels and wrapping when replacing it.

## Reduce foam

UI exposes `FoamWidth`, `CapFaceFoamIntensity`, and `CapRimFoamIntensity`. The world surface exposes `FaceFoamIntensity` and `EdgeFoamIntensity`. Reduce the appropriate intensity first. There is **no shared FoamIntensity parameter**. `FoamCoverage` and `FoamSecondaryCoverage` are pattern thresholds; setting them to zero is not a reliable universal off switch. Use the exact material table and preview the result.

## Make a logo or progress reveal

Create an instance of the UI master and use a suitable `ChamberMask` for the logo region. Assign it to the `LiquidImage` brush of a LiquidStatWidget child. Feed progress as `SetManualValues(Progress, 1)` with Progress in 0..1. Adjust `ShapeEdgeSoftness`, `SurfaceSoftness`, and the SurfaceCap controls to suit the artwork. Use a separate UMG Image for the border/frame. Compare the shipped `MI_UI_LiquidLogoReveal` and `MI_UI_Liquid_FillLogo` presets in the [asset catalog](materials/asset-catalog.md).

## Make clear glass or see-through liquid

For glass, lower `GlassOpacityScale` or tune `GlassCenterOpacity` and `GlassEdgeOpacity`; `GlassFresnelExponent` controls the center-to-edge response. Dark or nearly invisible glass may reflect lighting/environment choices, so test in the intended scene.

For see-through **liquid**, use the translucent body/surface variants and their `LiquidBodyOpacity` / `LiquidSurfaceOpacity` controls. The masked body's blend mode cannot become translucent by changing a scalar. Follow [Translucent flasks](translucent-flasks.md) for setup and current slosh compatibility.

## Customize damage or full feedback

UI/surface use the `Damage...` family. The body uses `Disruption...`, including the shipped spelling `DiscruptionResponseScale`. Tune colors, envelope durations, sharpness, and wave/brightness boosts in the instance; let the runtime set strengths and timestamps. Full-state glow and full-entry flare are separate: `FullGlow...` controls sustained full appearance, while `FullFlare...` and `FullStrengthPulseTime` control the entry effect. See [known limitations](known-limitations.md) before relying on native/network body damage mapping or mixing UI/world clocks.

## Make material bubbles easier to see without changing liquid opacity

Use **Material** mode on LiquidBubbles. On the chosen body instance, start with white `BubbleColor`, `BubbleBrightnessBoost=6`, `BubbleThreshold=0.42`, and `BubblePatternSoftness=0.1`. Set ambient strength to `0.9` through **Set Material Bubble Opacity** for a runtime flask. These are the comparison's visibility settings, not required defaults for every look.

Keep `LiquidBodyOpacity` and `LiquidSurfaceOpacity` at their existing values; the matched comparison uses 0.14/0.45. Check against both bright and dark backgrounds. In Niagara mode, use the component's Spawn Rate, Bubble Size, and particle Bubble Color instead. The selector suppresses shader bubbles while Niagara is active.
