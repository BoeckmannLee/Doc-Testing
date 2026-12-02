---
sidebar_label: "Niagara particle material"
---

# Niagara material variables

[Manual index](../overview.md) · [Material guide](../material-parameters.md) · [Asset catalog](asset-catalog.md)

Asset: `/StylizedLiquidToolkit/FX/M_LiquidBubble`. Actual class: **Material**. **2 exposed parameters**.

These two world-space inputs clip particle pixels to the current rendered liquid plane. The component owns them; use its Bubble Color, Size, Rise Speed, and Spawn Rate for particle appearance. The high preview plane origin is not a gameplay recommendation. Runtime/profile values are replaced by the supported presentation path. Texture values are full object paths. See the material guide for units, clock requirements, vector interpretation, and preview-default caveats.

| Exact name | Type | Stored default | Control | Meaning / tuning |
| --- | --- | --- | --- | --- |
| `BubblePlaneNormalWS` | vector | `(0, 0, 1, 0)` | Runtime | Runtime normalized world-space liquid-plane normal (XYZ). The bubble component updates it for particle pixel clipping; W is unused. |
| `BubblePlaneOriginWS` | vector | `(0, 0, 100000, 0)` | Runtime | Runtime world-space point on the rendered liquid plane (XYZ), in Unreal world units. The bubble component updates it; W is unused. |
