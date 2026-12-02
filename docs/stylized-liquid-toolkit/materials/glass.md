---
sidebar_label: "Glass shell"
---

# Glass material variables

[Manual index](../overview.md) · [Material guide](../material-parameters.md) · [Asset catalog](asset-catalog.md)

Asset: `/StylizedLiquidToolkit/LiquidMaterials/M_GlassShell`. Actual class: **Material**. **9 exposed parameters**.

The stored defaults below come from the shipped master, not an instance or gameplay recommendation. Runtime/profile values are replaced by the supported presentation path. Texture values are full object paths. See the material guide for units, clock requirements, vector interpretation, and preview-default caveats.

| Exact name | Type | Stored default | Control | Meaning / tuning |
| --- | --- | --- | --- | --- |
| `GlassCenterOpacity` | scalar | `0.008` | Appearance | Base opacity toward the center of the glass shell; intended 0..1. |
| `GlassEdgeOpacity` | scalar | `0.07` | Appearance | Opacity toward grazing/edge views of the glass; intended 0..1. |
| `GlassFresnelExponent` | scalar | `5` | Appearance | Fresnel exponent controlling how rapidly glass changes from center to edge response. |
| `GlassMetallic` | scalar | `0` | Appearance | Metallic material input; normally 0 for glass. |
| `GlassOpacityScale` | scalar | `1` | Appearance | Multiplier for the combined glass opacity response. |
| `GlassRoughness` | scalar | `0.04` | Appearance | Surface roughness; intended 0..1, with lower values producing sharper highlights. |
| `GlassSpecular` | scalar | `0.5` | Appearance | Specular input for the shell; tune with lighting and roughness. |
| `GlassSurfaceColor` | vector | `(0.02, 0.025, 0.03, 1)` | Appearance | Tint of the shell's surface response. |
| `GlassTransmittanceColor` | vector | `(0.96, 0.99, 1, 1)` | Appearance | Thin-translucent transmission tint through the shell. |
