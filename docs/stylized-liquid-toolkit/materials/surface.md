---
sidebar_label: "Liquid surface"
---

# Surface material variables

[Manual index](../overview.md) · [Material guide](../material-parameters.md) · [Asset catalog](asset-catalog.md)

Asset: `/StylizedLiquidToolkit/LiquidMaterials/M_Liquid_Surface`. Actual class: **Material**. **61 exposed parameters**.

The stored defaults below come from the shipped master, not an instance or gameplay recommendation. Runtime/profile values are replaced by the supported presentation path. Texture values are full object paths. See the material guide for units, clock requirements, vector interpretation, and preview-default caveats.

| Exact name | Type | Stored default | Control | Meaning / tuning |
| --- | --- | --- | --- | --- |
| `BodyBrightness` | scalar | `0.08` | Appearance | Brightness multiplier for the liquid body color; high values can appear emissive. |
| `DamageResponseScale` | scalar | `8` | Appearance | UI/surface damage: multiplier mapping event strength to the response. |
| `DamageStrength` | scalar | `0` | Runtime | UI/surface damage: positive event strength supplied by compatible runtime presentation, normally normalized 0..1. |
| `DamageWaveAmplitudeBoost` | scalar | `1` | Appearance | UI/surface damage: wave amplitude added by the event. |
| `DamageWaveDuration` | scalar | `1.5` | Appearance | UI/surface damage: event wave envelope lifetime in seconds. |
| `DamageWaveSharpness` | scalar | `0.75` | Appearance | UI/surface damage: event wave envelope shape/decay exponent. |
| `EdgeFoamEnd` | scalar | `0.98` | Appearance | Outer/end boundary of the world-surface edge-foam band in its edge mask. |
| `EdgeFoamIntensity` | scalar | `0.12` | Appearance | Intensity of world-surface perimeter foam; reduce toward 0 to suppress it. |
| `EdgeFoamStart` | scalar | `0.75` | Appearance | Inner/start boundary of the world-surface edge-foam band. |
| `FaceFoamIntensity` | scalar | `0.06` | Appearance | Intensity of foam across the world-surface face. |
| `FillChangeTime` | scalar | `0` | Runtime | Time origin of the latest fill/effect change in seconds; must share the material Time node clock. |
| `FoamColor` | vector | `(1, 1, 1, 1)` | Appearance | Tint of the foam pattern. |
| `FoamCoverage` | scalar | `0.55` | Appearance | Primary foam pattern threshold/coverage control; zero is not a universal off value. |
| `FoamPanSpeedX` | scalar | `-0.01` | Appearance | Horizontal panning rate of the primary foam pattern. |
| `FoamPanSpeedY` | scalar | `-0.01` | Appearance | Vertical/second-axis panning rate of the primary foam pattern. |
| `FoamPatternSoftness` | scalar | `0.14` | Appearance | Softness of primary foam shape extraction. |
| `FoamSecondaryInfluence` | scalar | `0` | Appearance | Blend contribution of the secondary foam pattern. |
| `FoamSecondaryPanSpeedX` | scalar | `0.01` | Appearance | Horizontal panning rate of secondary foam. |
| `FoamSecondaryPanSpeedY` | scalar | `0.01` | Appearance | Vertical/second-axis panning rate of secondary foam. |
| `FoamSecondaryTilingX` | scalar | `0.01` | Appearance | Horizontal repetition of the secondary foam pattern. |
| `FoamSecondaryTilingY` | scalar | `0.01` | Appearance | Vertical repetition of the secondary foam pattern. |
| `FoamSecondaryUOffset` | scalar | `0.1` | Appearance | U-coordinate offset of secondary foam. |
| `FoamSecondaryVOffset` | scalar | `0.1` | Appearance | V-coordinate offset of secondary foam. |
| `FoamTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Foam.T_UI_Liquid_Foam` | Appearance | Texture supplying the foam pattern; preserve expected channels and wrapping. |
| `FoamTilingX` | scalar | `1` | Appearance | Horizontal repetition of the primary foam pattern. |
| `FoamTilingY` | scalar | `1` | Appearance | Vertical repetition of the primary foam pattern. |
| `LiquidNoiseSpeedX` | scalar | `0.01` | Appearance | Horizontal animation/panning rate for liquid noise. |
| `LiquidNoiseSpeedY` | scalar | `-0.015` | Appearance | Vertical/second-axis animation rate for liquid noise. |
| `LiquidNoiseStrength` | scalar | `0.08` | Appearance | Magnitude of the body/UI liquid noise contribution. |
| `LiquidNoiseTexture` | texture | `/StylizedLiquidToolkit/UI/Texture/T_UI_Liquid_Noise.T_UI_Liquid_Noise` | Appearance | Texture providing liquid noise; retain expected channels/wrapping. |
| `LiquidNoiseTiling` | scalar | `1.5` | Appearance | Shared scalar repetition of world-surface liquid noise. |
| `LiquidSurfaceCenterColor` | vector | `(0.65, 0.08, 0.3, 1)` | Appearance | Color toward the center of the world liquid cap. |
| `LiquidSurfaceColor` | vector | `(0.45, 0.02, 0.2, 1)` | Appearance | Main/outer color of the world liquid cap. |
| `PhysicalSloshAmount` | scalar | `0` | Runtime | Normalized cosmetic wave energy supplied by the slosh component; not the liquid fill. |
| `PhysicalSloshAmplitudeBoost` | scalar | `1` | Appearance | Amount by which physical-slosh energy boosts the surface-wave amplitude. |
| `PhysicalSloshCapFitX` | vector | `(0, 0, 0, 0)` | Profile/runtime | World-space basis offset for the cap-fit deformation X contribution, supplied by presentation. |
| `PhysicalSloshCapFitY` | vector | `(0, 0, 0, 0)` | Profile/runtime | World-space basis offset for the cap-fit deformation Y contribution, supplied by presentation. |
| `PhysicalSloshCapFitZ` | vector | `(0, 0, 0, 0)` | Profile/runtime | World-space basis offset for the cap-fit deformation Z contribution, supplied by presentation. |
| `PhysicalSloshDirectionX` | scalar | `1` | Runtime | X component of the directional physical-slosh wave. |
| `PhysicalSloshDirectionY` | scalar | `0` | Runtime | Y component of the directional physical-slosh wave; zero vector falls back to the graph default. |
| `PhysicalSloshFrequency` | scalar | `2` | Appearance | Spatial frequency of the directional physical-slosh wave; distinct from spring TiltFrequencyHz. |
| `PhysicalSloshSpeed` | scalar | `0.8` | Appearance | Animation rate of the directional physical-slosh wave. |
| `ReactiveWaveMaxAmplitude` | scalar | `5` | Appearance | Upper amplitude limit for the graph's combined reactive wave contribution; geometry still requires visual checks. |
| `RecoveryWaveAmplitudeBoost` | scalar | `0.5` | Appearance | Wave amplitude added by a recovery/refill event. |
| `RecoveryWaveDuration` | scalar | `5` | Appearance | Lifetime of the recovery wave envelope, in seconds. |
| `RecoveryWaveResponseScale` | scalar | `6` | Appearance | Multiplier mapping recovery strength into wave response. |
| `RecoveryWaveSharpness` | scalar | `0.8` | Appearance | Shape/decay exponent of the recovery wave envelope. |
| `RefillStrength` | scalar | `0` | Runtime | Positive normalized refill input supplied by presentation; distinct from ambient bubble opacity. |
| `ShapeEdgeSoftness` | scalar | `0` | Appearance | Softness of the outer UI chamber/mask boundary. |
| `SurfaceCenterHighlightPower` | scalar | `1.5` | Appearance | Exponent shaping the world-cap center highlight. |
| `SurfaceCenterHighlightStrength` | scalar | `0.05` | Appearance | Intensity of the world-cap center highlight. |
| `SurfaceOpacity` | scalar | `1` | Appearance | Standard world-cap opacity input, intended 0..1; compare LiquidSurfaceOpacity on prebuilt translucent variants. |
| `SurfaceVisibility` | scalar | `1` | Appearance | Visibility multiplier for the surface treatment; actor cap visibility can also hide the mesh. |
| `WaveAmplitude` | scalar | `0.12` | Appearance | Base liquid wave displacement/height contribution; coordinate with geometry and reactive limits. |
| `WaveEdgeLockSoftness` | scalar | `0.25` | Appearance | Softness of the world-surface UV perimeter locking transition. |
| `WaveEdgeLockStart` | scalar | `0.7` | Appearance | UV-edge region where world-surface wave locking begins. |
| `WaveFrequencyX` | scalar | `2` | Appearance | X-axis spatial frequency of the world-surface wave. |
| `WaveFrequencyY` | scalar | `2.5` | Appearance | Y-axis spatial frequency of the world-surface wave. |
| `WaveSecondaryStrength` | scalar | `0.1` | Appearance | Contribution of the secondary wave relative to the main wave. |
| `WaveSpeedX` | scalar | `0.3` | Appearance | X-axis animation rate of the world-surface wave. |
| `WaveSpeedY` | scalar | `0.22` | Appearance | Y-axis animation rate of the world-surface wave. |
