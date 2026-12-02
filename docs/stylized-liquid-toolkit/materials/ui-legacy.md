---
sidebar_label: "Legacy UI material"
---

# UILegacy material variables

[Manual index](../overview.md) · [Material guide](../material-parameters.md) · [Asset catalog](asset-catalog.md)

Asset: `/StylizedLiquidToolkit/UI/Materials/M_UI_Liquid_Master`. Actual class: **Material**. **112 exposed parameters**.

The stored defaults below come from the shipped master, not an instance or gameplay recommendation. Runtime/profile values are replaced by the supported presentation path. Texture values are full object paths. See the material guide for units, clock requirements, vector interpretation, and preview-default caveats.

| Exact name | Type | Stored default | Control | Meaning / tuning |
| --- | --- | --- | --- | --- |
| `AmbientBubbleOpacity` | scalar | `0.16` | Appearance / world bubble mode | Opacity/visibility multiplier for the continuously animated ambient bubble layer; reduce toward 0 for fewer visible bubbles. |
| `BubbleColor` | vector | `(1, 0.55, 0.4, 1)` | Appearance | Tint for the ambient bubble layer. |
| `BubbleDriftX` | scalar | `0.004` | Appearance | Horizontal drift of the ambient bubble pattern. |
| `BubblePatternSoftness` | scalar | `0.08` | Appearance | Softness of the ambient bubble pattern extraction threshold. |
| `BubbleRiseSpeed` | scalar | `0.045` | Appearance | Vertical panning rate for ambient bubbles; sign changes direction. |
| `BubbleSurfaceFadeDepth` | scalar | `0.025` | Appearance | Body-local depth over which bubbles fade near the liquid surface. |
| `BubbleTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Bubbles.T_UI_Liquid_Bubbles` | Appearance | Texture supplying the ambient bubble pattern; preserve the expected mask channels and wrapping. |
| `BubbleThreshold` | scalar | `0.52` | Appearance | Threshold used to isolate bubble shapes from their texture; tune with pattern softness. |
| `BubbleTilingX` | scalar | `2.5` | Appearance | Horizontal repetition of the ambient bubble pattern. |
| `BubbleTilingY` | scalar | `2` | Appearance | Vertical repetition of the ambient bubble pattern. |
| `CapFaceFoamIntensity` | scalar | `0.3` | Appearance | Foam contribution across the UI cap face; reduce toward 0 to suppress that layer. |
| `CapFoamBottomFadeWidth` | scalar | `0.1` | Appearance | Width of the UI cap foam fade at its lower boundary. |
| `CapFoamBottomInset` | scalar | `0.05` | Appearance | Inset of the UI cap foam lower boundary. |
| `CapHighlightColor` | vector | `(1, 0.84, 0.68, 1)` | Appearance | Tint of the UI cap highlight. |
| `CapHighlightDepth` | scalar | `0.003` | Appearance | Depth/extent of the UI cap highlight band. |
| `CapHighlightEdgeStrength` | scalar | `0.35` | Appearance | Extra highlight contribution around the UI cap edge. |
| `CapHighlightSoftness` | scalar | `0.0015` | Appearance | Softness of the UI cap highlight transition. |
| `CapHighlightStrength` | scalar | `0.45` | Appearance | Intensity of the UI cap highlight. |
| `CapRimFoamIntensity` | scalar | `0.18` | Appearance | Foam intensity at the UI cap rim; separate from face foam. |
| `CapShadowDepth` | scalar | `0.007` | Appearance | Depth/extent of the UI cap shadow band. |
| `CapShadowSoftness` | scalar | `0.0035` | Appearance | Softness of the UI cap shadow transition. |
| `CapShadowStrength` | scalar | `0.12` | Appearance | Intensity of the UI cap shadow. |
| `ChamberMask` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_ExampleMask.T_UI_ExampleMask` | Appearance | Texture defining the UI liquid chamber/shape; preserve the graph's expected channels when replacing it. |
| `DiscruptionResponseScale` | scalar | `8` | Appearance | Response multiplier for body/legacy-UI disruption. This misspelling is the actual shipped parameter name; use it literally. |
| `DisruptionBrightnessBoost` | scalar | `0.15` | Appearance | Body/legacy-UI disruption: additional brightness during the event. |
| `DisruptionFlashColor` | vector | `(1, 0.1, 0.1, 1)` | Appearance | Body/legacy-UI disruption: event flash tint. |
| `DisruptionFlashDuration` | scalar | `1.5` | Appearance | Body/legacy-UI disruption: flash lifetime in seconds. |
| `DisruptionFlashSharpness` | scalar | `1.8` | Appearance | Body/legacy-UI disruption: flash envelope shape/decay exponent. |
| `DisruptionStrength` | scalar | `10` | Runtime | Body/legacy-UI disruption: positive event strength supplied by compatible runtime presentation, normally normalized 0..1. |
| `DisruptionTintStrength` | scalar | `0.45` | Appearance | Body/legacy-UI disruption: blend strength of the event color over the base liquid. |
| `DisruptionWaveAmplitudeBoost` | scalar | `0.01` | Appearance | Body/legacy-UI disruption: wave amplitude added by the event. |
| `FillAmount` | scalar | `0.5` | Runtime | Normalized fill target, normally 0..1. UI shaders transition from PreviousFillAmount; world bodies clip at the presented fill. |
| `FillChangeTime` | scalar | `0` | Runtime | Time origin of the latest fill/effect change in seconds; must share the material Time node clock. |
| `FillTransitionSeconds` | scalar | `0.5` | Appearance | Shader-side transition/envelope duration in seconds; distinct from the actor's Blueprint fill Timeline duration. |
| `FoamColor` | vector | `(1, 0.65, 0.55, 1)` | Appearance | Tint of the foam pattern. |
| `FoamCoverage` | scalar | `0.55` | Appearance | Primary foam pattern threshold/coverage control; zero is not a universal off value. |
| `FoamPanSpeed` | scalar | `0.015` | Appearance | Panning rate of the primary world-surface foam pattern. |
| `FoamPatternSoftness` | scalar | `0.14` | Appearance | Softness of primary foam shape extraction. |
| `FoamSecondaryCoverage` | scalar | `0.56` | Appearance | Coverage/threshold of the secondary foam pattern. |
| `FoamSecondaryInfluence` | scalar | `0.18` | Appearance | Blend contribution of the secondary foam pattern. |
| `FoamSecondaryPanSpeed` | scalar | `0.0035` | Appearance | Panning rate of the secondary world-surface foam layer. |
| `FoamSecondarySoftness` | scalar | `0.18` | Appearance | Threshold softness for the secondary foam layer. |
| `FoamSecondaryTilingX` | scalar | `0.55` | Appearance | Horizontal repetition of the secondary foam pattern. |
| `FoamSecondaryTilingY` | scalar | `0.18` | Appearance | Vertical repetition of the secondary foam pattern. |
| `FoamSecondaryUOffset` | scalar | `0.37` | Appearance | U-coordinate offset of secondary foam. |
| `FoamSecondaryVOffset` | scalar | `0.21` | Appearance | V-coordinate offset of secondary foam. |
| `FoamShapePower` | scalar | `0.8` | Appearance | Exponent shaping the foam mask; changes contrast/profile. |
| `FoamSoftness` | scalar | `0.002` | Appearance | Softness of the foam band/mask boundary. |
| `FoamTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Foam.T_UI_Liquid_Foam` | Appearance | Texture supplying the foam pattern; preserve expected channels and wrapping. |
| `FoamTilingX` | scalar | `0.85` | Appearance | Horizontal repetition of the primary foam pattern. |
| `FoamTilingY` | scalar | `0.3` | Appearance | Vertical repetition of the primary foam pattern. |
| `FoamVerticalOffset` | scalar | `0.15` | Appearance | Vertical placement offset of the foam band. |
| `FoamWidth` | scalar | `0.0055` | Appearance | Width of the UI foam band; distinct from world face/edge intensity. |
| `FullFlareBrightness` | scalar | `0.55` | Appearance | One-shot full-entry flare: brightness contribution. |
| `FullFlareColor` | vector | `(1, 0.92, 0.58, 1)` | Appearance | One-shot full-entry flare: color tint. |
| `FullFlareDuration` | scalar | `0.65` | Appearance | One-shot full-entry flare: lifetime in seconds. |
| `FullFlareFoamTintStrength` | scalar | `0.25` | Appearance | One-shot full-entry flare: tint contribution to foam. |
| `FullFlareSharpness` | scalar | `1.35` | Appearance | One-shot full-entry flare: envelope shape/decay exponent. |
| `FullFlareTintStrength` | scalar | `0.6` | Appearance | One-shot full-entry flare: blend contribution over the base liquid. |
| `FullGlowBrightness` | scalar | `0.08` | Appearance | Persistent full-state glow: brightness contribution. |
| `FullGlowColor` | vector | `(1, 0.55, 0.18, 1)` | Appearance | Persistent full-state glow: color tint. |
| `FullGlowStartFill` | scalar | `0.97` | Appearance | Persistent full-state glow: normalized fill where the glow begins contributing. |
| `FullGlowTintStrength` | scalar | `0.1` | Appearance | Persistent full-state glow: blend contribution over the base liquid. |
| `FullStrength` | scalar | `0` | Runtime | Persistent normalized full-state input, normally 0 or 1; separate from the one-shot flare timestamp. |
| `FullStrengthPulseTime` | scalar | `-1000` | Runtime | Start time in seconds for a full-entry flare, on the material's compatible clock. |
| `LiquidColor` | vector | `(1, 0.05, 0.02, 1)` | Appearance | Main liquid color/tint; coordinate it with deep and surface colors. |
| `LiquidGradientPower` | scalar | `1.35` | Appearance | Exponent shaping the liquid depth/fill color gradient. |
| `LiquidNoiseSpeedX` | scalar | `0.008` | Appearance | Horizontal animation/panning rate for liquid noise. |
| `LiquidNoiseSpeedY` | scalar | `-0.012` | Appearance | Vertical/second-axis animation rate for liquid noise. |
| `LiquidNoiseStrength` | scalar | `0.08` | Appearance | Magnitude of the body/UI liquid noise contribution. |
| `LiquidNoiseSurfaceStrength` | scalar | `0.35` | Appearance | Noise contribution affecting the surface region. |
| `LiquidNoiseTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Noise.T_UI_Liquid_Noise` | Appearance | Texture providing liquid noise; retain expected channels/wrapping. |
| `LiquidNoiseTilingX` | scalar | `1.25` | Appearance | Horizontal repetition of liquid noise. |
| `LiquidNoiseTilingY` | scalar | `1.5` | Appearance | Vertical/second-axis repetition of liquid noise. |
| `LiquidSurfaceColor` | vector | `(1, 0.2, 0.1, 1)` | Appearance | Main/outer color of the world liquid cap. |
| `LowWarning` | scalar | `0` | Runtime | Persistent low-state shader input, normally 0 or 1; threshold logic belongs to the widget/actor. |
| `PreviousFillAmount` | scalar | `0.5` | Runtime | Previous UI fill target used as the shader transition start. |
| `ReactiveWaveMaxAmplitude` | scalar | `0.015` | Appearance | Upper amplitude limit for the graph's combined reactive wave contribution; geometry still requires visual checks. |
| `RecoveryBubbleDriftX` | scalar | `-0.008` | Appearance | Horizontal drift of recovery/refill bubbles. |
| `RecoveryBubbleDuration` | scalar | `0.9` | Appearance | Duration of the recovery bubble envelope, in seconds. |
| `RecoveryBubbleOpacity` | scalar | `0.85` | Appearance / world bubble mode | Opacity multiplier for the recovery bubble plume. |
| `RecoveryBubbleRiseSpeed` | scalar | `0.12` | Appearance | Vertical animation rate of recovery bubbles. |
| `RecoveryBubbleSoftness` | scalar | `0.1` | Appearance | Softness of recovery bubble shape extraction. |
| `RecoveryBubbleStrength` | scalar | `8` | Runtime | Normalized strength of the recovery bubble event layer, driven by compatible presentation. |
| `RecoveryBubbleThreshold` | scalar | `0.44` | Appearance | Threshold isolating recovery bubble shapes from their texture. |
| `RecoveryBubbleTilingX` | scalar | `3.4` | Appearance | Horizontal repetition of recovery bubble shapes. |
| `RecoveryBubbleTilingY` | scalar | `2.8` | Appearance | Vertical repetition of recovery bubble shapes. |
| `RecoveryBubbleUOffset` | scalar | `0.37` | Appearance | U-coordinate placement offset for the recovery plume. |
| `RecoveryBubbleVOffset` | scalar | `0.19` | Appearance | V-coordinate placement offset for the recovery plume. |
| `RefillStrength` | scalar | `1` | Runtime | Positive normalized refill input supplied by presentation; distinct from ambient bubble opacity. |
| `SurfaceCapCenterDepth` | scalar | `0.04` | Appearance | Depth of the simulated UI cap at its center. |
| `SurfaceCapCenterU` | scalar | `0.5` | Appearance | Horizontal UV center of the simulated UI cap. |
| `SurfaceCapColor` | vector | `(1, 0.58, 0.44, 1)` | Appearance | Tint of the simulated UI surface cap. |
| `SurfaceCapCurvePower` | scalar | `2` | Appearance | Exponent shaping the UI cap curve. |
| `SurfaceCapEdgeDepth` | scalar | `0.008` | Appearance | Depth of the simulated UI cap at its edge. |
| `SurfaceCapEdgeFeather` | scalar | `0.08` | Appearance | Feathering at the horizontal cap boundary. |
| `SurfaceCapHalfWidth` | scalar | `0.42` | Appearance | Half-width of the UI cap about its center in UV space. |
| `SurfaceCapOpacity` | scalar | `0.85` | Appearance | Opacity of the UI cap overlay, intended 0..1. |
| `SurfaceCapRearRise` | scalar | `0.015` | Appearance | Vertical rise of the rear part of the simulated UI cap. |
| `SurfaceCapSoftness` | scalar | `0.004` | Appearance | Softness of the simulated UI cap boundary. |
| `SurfaceCapTintStrength` | scalar | `0.22` | Appearance | Blend strength of the cap tint over the UI liquid. |
| `SurfaceSoftness` | scalar | `0.025` | Appearance | Softness of the UI liquid surface/fill boundary. |
| `WarningBrightnessBoost` | scalar | `0.12` | Appearance | Brightness added by low-warning feedback. |
| `WarningColor` | vector | `(1, 0.1, 0.15, 1)` | Appearance | Tint used by low-warning feedback. |
| `WarningMaxBlend` | scalar | `0.28` | Appearance | Upper blend level of the pulsing low-warning tint. |
| `WarningMinBlend` | scalar | `0.06` | Appearance | Lower blend level of the pulsing low-warning tint. |
| `WarningPulseSharpness` | scalar | `1.5` | Appearance | Exponent shaping the warning pulse. |
| `WarningPulseSpeed` | scalar | `1.15` | Appearance | Rate of the low-warning pulse animation. |
| `WaveAmplitude` | scalar | `0.002` | Appearance | Base liquid wave displacement/height contribution; coordinate with geometry and reactive limits. |
| `WaveEndpointFadeRange` | scalar | `0.05` | Appearance | Range over which the UI wave is attenuated near its endpoints. |
| `WaveFrequency` | scalar | `2` | Appearance | Spatial frequency of the main UI wave. |
| `WaveSpeed` | scalar | `0.12` | Appearance | Animation rate of the UI wave. |
