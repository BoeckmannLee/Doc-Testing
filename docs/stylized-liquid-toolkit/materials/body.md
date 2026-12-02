---
sidebar_label: "Liquid body"
---

# Body material variables

[Manual index](../overview.md) · [Material guide](../material-parameters.md) · [Asset catalog](asset-catalog.md)

Asset: `/StylizedLiquidToolkit/LiquidMaterials/M_Liquid_Body`. Actual class: **Material**. **73 exposed parameters**.

The stored defaults below come from the shipped master, not an instance or gameplay recommendation. Runtime/profile values are replaced by the supported presentation path. Texture values are full object paths. See the material guide for units, clock requirements, vector interpretation, and preview-default caveats.

| Exact name | Type | Stored default | Control | Meaning / tuning |
| --- | --- | --- | --- | --- |
| `AmbientBubbleOpacity` | scalar | `0.25` | Appearance / world bubble mode | Opacity/visibility multiplier for the continuously animated ambient bubble layer; reduce toward 0 for fewer visible bubbles. |
| `BodyBrightness` | scalar | `0.06` | Appearance | Brightness multiplier for the liquid body color; high values can appear emissive. |
| `BodyEdgeSoftness` | scalar | `0.0001` | Appearance | Softness of the body fill/clip boundary; keep a small positive value and test against the cap seam. |
| `BubbleBrightnessBoost` | scalar | `0.4` | Appearance | Additional brightness applied to bubble highlights. |
| `BubbleCenterX` | scalar | `0` | Appearance | Horizontal center of the bubble coordinate mapping. |
| `BubbleCenterY` | scalar | `0` | Appearance | Vertical/second-axis center of the bubble coordinate mapping. |
| `BubbleColor` | vector | `(1, 0.3, 0.6, 1)` | Appearance | Tint for the ambient bubble layer. |
| `BubbleCylinderRotation` | scalar | `0` | Appearance | Rotation offset around the world body cylindrical bubble mapping; changes pattern placement around the vessel. |
| `BubbleDriftX` | scalar | `0.004` | Appearance | Horizontal drift of the ambient bubble pattern. |
| `BubblePatternSoftness` | scalar | `0.12` | Appearance | Softness of the ambient bubble pattern extraction threshold. |
| `BubbleRiseSpeed` | scalar | `0.05` | Appearance | Vertical panning rate for ambient bubbles; sign changes direction. |
| `BubbleSurfaceFadeDepth` | scalar | `0.025` | Appearance | Body-local depth over which bubbles fade near the liquid surface. |
| `BubbleTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Bubbles.T_UI_Liquid_Bubbles` | Appearance | Texture supplying the ambient bubble pattern; preserve the expected mask channels and wrapping. |
| `BubbleThreshold` | scalar | `0.48` | Appearance | Threshold used to isolate bubble shapes from their texture; tune with pattern softness. |
| `BubbleTilingX` | scalar | `1.7` | Appearance | Horizontal repetition of the ambient bubble pattern. |
| `BubbleTilingY` | scalar | `1.6` | Appearance | Vertical repetition of the ambient bubble pattern. |
| `DiscruptionResponseScale` | scalar | `8` | Appearance | Response multiplier for body/legacy-UI disruption. This misspelling is the actual shipped parameter name; use it literally. |
| `DisruptionBrightnessBoost` | scalar | `0.08` | Appearance | Body/legacy-UI disruption: additional brightness during the event. |
| `DisruptionFlashColor` | vector | `(1, 0.25, 0.05, 1)` | Appearance | Body/legacy-UI disruption: event flash tint. |
| `DisruptionFlashDuration` | scalar | `0.2` | Appearance | Body/legacy-UI disruption: flash lifetime in seconds. |
| `DisruptionFlashSharpness` | scalar | `1.8` | Appearance | Body/legacy-UI disruption: flash envelope shape/decay exponent. |
| `DisruptionStrength` | scalar | `10` | Runtime | Body/legacy-UI disruption: positive event strength supplied by compatible runtime presentation, normally normalized 0..1. |
| `DisruptionTintStrength` | scalar | `0.35` | Appearance | Body/legacy-UI disruption: blend strength of the event color over the base liquid. |
| `DisruptionWaveAmplitudeBoost` | scalar | `0.01` | Appearance | Body/legacy-UI disruption: wave amplitude added by the event. |
| `FillAmount` | scalar | `0.1` | Runtime | Normalized fill target, normally 0..1. UI shaders transition from PreviousFillAmount; world bodies clip at the presented fill. |
| `FillChangeTime` | scalar | `0` | Runtime | Time origin of the latest fill/effect change in seconds; must share the material Time node clock. |
| `FillTransitionSeconds` | scalar | `5` | Appearance | Shader-side transition/envelope duration in seconds; distinct from the actor's Blueprint fill Timeline duration. |
| `FullFlareBrightness` | scalar | `0.55` | Appearance | One-shot full-entry flare: brightness contribution. |
| `FullFlareColor` | vector | `(1, 0.75, 0.9, 1)` | Appearance | One-shot full-entry flare: color tint. |
| `FullFlareDuration` | scalar | `0.65` | Appearance | One-shot full-entry flare: lifetime in seconds. |
| `FullFlareSharpness` | scalar | `1.35` | Appearance | One-shot full-entry flare: envelope shape/decay exponent. |
| `FullFlareTintStrength` | scalar | `0.2` | Appearance | One-shot full-entry flare: blend contribution over the base liquid. |
| `FullGlowBrightness` | scalar | `0.05` | Appearance | Persistent full-state glow: brightness contribution. |
| `FullGlowColor` | vector | `(1, 0.25, 0.55, 1)` | Appearance | Persistent full-state glow: color tint. |
| `FullGlowStartFill` | scalar | `0.97` | Appearance | Persistent full-state glow: normalized fill where the glow begins contributing. |
| `FullGlowTintStrength` | scalar | `0.06` | Appearance | Persistent full-state glow: blend contribution over the base liquid. |
| `FullStrength` | scalar | `1` | Runtime | Persistent normalized full-state input, normally 0 or 1; separate from the one-shot flare timestamp. |
| `FullStrengthPulseTime` | scalar | `-1000` | Runtime | Start time in seconds for a full-entry flare, on the material's compatible clock. |
| `LiquidDeepColor` | vector | `(0.4, 0, 0.4, 1)` | Appearance | Deeper/bottom liquid tint used by the body/UI color gradient. |
| `LiquidGradientPower` | scalar | `1.35` | Appearance | Exponent shaping the liquid depth/fill color gradient. |
| `LiquidMaxZ` | scalar | `13` | Profile/runtime | Highest usable liquid plane in body-local units; must be greater than LiquidMinZ. |
| `LiquidMinZ` | scalar | `0` | Profile/runtime | Lowest usable liquid plane in body-local units; supplied by the container profile. |
| `LiquidNoiseSpeedX` | scalar | `0.008` | Appearance | Horizontal animation/panning rate for liquid noise. |
| `LiquidNoiseSpeedY` | scalar | `-0.012` | Appearance | Vertical/second-axis animation rate for liquid noise. |
| `LiquidNoiseStrength` | scalar | `0.08` | Appearance | Magnitude of the body/UI liquid noise contribution. |
| `LiquidNoiseTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Noise.T_UI_Liquid_Noise` | Appearance | Texture providing liquid noise; retain expected channels/wrapping. |
| `LiquidNoiseTilingX` | scalar | `1.25` | Appearance | Horizontal repetition of liquid noise. |
| `LiquidNoiseTilingY` | scalar | `1.5` | Appearance | Vertical/second-axis repetition of liquid noise. |
| `LiquidPlaneNormalLocal` | vector | `(0, 0, 1, 0)` | Profile/runtime | XYZ normal of the active plane in body-local space; set by presentation, normally normalized. |
| `LiquidPlaneOriginLocal` | vector | `(0, 0, 0, 0)` | Profile/runtime | XYZ point on the active liquid plane in body-local units; set by presentation. |
| `LiquidSurfaceColor` | vector | `(1, 0, 1, 1)` | Appearance | Main/outer color of the world liquid cap. |
| `LowWarning` | scalar | `0` | Runtime | Persistent low-state shader input, normally 0 or 1; threshold logic belongs to the widget/actor. |
| `PreviousFillAmount` | scalar | `0.5` | Runtime | Previous UI fill target used as the shader transition start. |
| `RecoveryBubbleDriftX` | scalar | `-0.008` | Appearance | Horizontal drift of recovery/refill bubbles. |
| `RecoveryBubbleDuration` | scalar | `0.9` | Appearance | Duration of the recovery bubble envelope, in seconds. |
| `RecoveryBubbleOpacity` | scalar | `2.85` | Appearance / world bubble mode | Opacity multiplier for the recovery bubble plume. |
| `RecoveryBubbleRiseSpeed` | scalar | `0.12` | Appearance | Vertical animation rate of recovery bubbles. |
| `RecoveryBubbleSoftness` | scalar | `0.1` | Appearance | Softness of recovery bubble shape extraction. |
| `RecoveryBubbleStrength` | scalar | `8` | Runtime | Normalized strength of the recovery bubble event layer, driven by compatible presentation. |
| `RecoveryBubbleTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_RecoveryBubbles.T_RecoveryBubbles` | Appearance | Texture supplying recovery bubble shapes. |
| `RecoveryBubbleThreshold` | scalar | `0.44` | Appearance | Threshold isolating recovery bubble shapes from their texture. |
| `RecoveryBubbleTilingX` | scalar | `3.4` | Appearance | Horizontal repetition of recovery bubble shapes. |
| `RecoveryBubbleTilingY` | scalar | `2.8` | Appearance | Vertical repetition of recovery bubble shapes. |
| `RecoveryBubbleUOffset` | scalar | `0.37` | Appearance | U-coordinate placement offset for the recovery plume. |
| `RecoveryBubbleVOffset` | scalar | `0.19` | Appearance | V-coordinate placement offset for the recovery plume. |
| `RefillStrength` | scalar | `1` | Runtime | Positive normalized refill input supplied by presentation; distinct from ambient bubble opacity. |
| `UseLiquidPlane` | scalar | `0` | Profile/runtime | 0 selects the legacy upright body path; 1 enables the explicit plane inputs written by current presentation. |
| `WarningBrightnessBoost` | scalar | `0.12` | Appearance | Brightness added by low-warning feedback. |
| `WarningColor` | vector | `(1, 0.1, 0.15, 1)` | Appearance | Tint used by low-warning feedback. |
| `WarningMaxBlend` | scalar | `0.28` | Appearance | Upper blend level of the pulsing low-warning tint. |
| `WarningMinBlend` | scalar | `0.06` | Appearance | Lower blend level of the pulsing low-warning tint. |
| `WarningPulseSharpness` | scalar | `1.5` | Appearance | Exponent shaping the warning pulse. |
| `WarningPulseSpeed` | scalar | `1.15` | Appearance | Rate of the low-warning pulse animation. |
