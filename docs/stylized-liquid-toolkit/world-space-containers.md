---
sidebar_label: "World-space containers"
---

# World-space containers

[Manual index](overview.md) · [Profiles](container-profiles.md) · [Slosh](physics-responsive-slosh.md)

## Configure a reusable flask

Create a child of `/StylizedLiquidToolkit/Blueprint/BP_Flask` in your own content. In its **Class Defaults**, assign `VisualTable` to `/StylizedLiquidToolkit/Data/DT_FlaskVisuals` and `FlaskRowName` to a valid row such as `SM_Potion_1`. Compile and place the child. These exact property names matter when making a custom integration. The parent Blueprint's row name is empty; a meshless parent instance is not a complete preset.

Set Maximum/Initial Flask Value in Details. The native defaults are 100/100. Keep Run Automatic Test disabled for gameplay, or call **Stop Automatic Test** before binding your resource. The shipped Blueprint's `FillTransitionSeconds` is 1 second; this is distinct from stored material preview defaults.

| Call | Units and result |
| --- | --- |
| `SetFlaskValue(75)` | Target raw value; at maximum 100, this targets 75% |
| `SetFlaskFillPercent(0.75)` | Target normalized fill independent of configured maximum |
| `ApplyFlaskDamage(25)` | Subtract raw flask units |
| `ApplyFlaskRestore(10)` | Add raw flask units |
| `ResetFlaskValue()` | Return to the configured initial value and clear/reset presentation state |
| `GetFlaskFillPercent()` | Target normalized resource fill |
| `GetDisplayedLiquidFill()` | Currently displayed/interpolated fill |

Subscribe to `OnFlaskValueChanged`, `OnFlaskDamaged`, or `OnFlaskRestored` when another system needs notification. Flask mutations do not automatically damage/heal a character. In replicated mode, use the authority component as described in [Multiplayer](multiplayer.md); client-side mutations are ignored.

## How the visual pieces work

The glass shell, liquid body, and liquid surface are separate components/material roles. The standard body material is **Surface / Masked / Unlit**. The standard surface material is **Surface / Translucent / Unlit / Two Sided**. Glass uses a translucent Thin Translucent material with surface forward lighting. The body clips to the fill plane; the matched top mesh supplies the visible cap.

`BP_Flask` selects row assets, creates active body/surface MIDs, evaluates the `XYScale` profile curve, and passes the final presentation to `ApplyLiquidPlanePresentation`. Preserve that final native handoff in child/custom graphs, especially when using slosh. Avoid another Tick or Timeline independently writing the cap's transform.

The body's `FillAmount`, `LiquidMinZ`, `LiquidMaxZ`, and plane inputs control clipping. The **surface master does not expose FillAmount**: its height follows the cap component transform. Setting a scalar named FillAmount on that surface cannot raise it. At `SurfaceHideAtOrAboveFill` the cap is intentionally hidden; the row default is 0.98. Evaluate surface appearance below that threshold when testing.

## Attach a health flask to a character

1. Add a **Child Actor Component** to the character and select your configured BP_Flask child as its class. Attach it to the desired mesh socket and position it.
2. Disable collision and physics simulation on its visual meshes when they are purely attached decoration. Keep body scale uniform and positive for physical slosh.
3. Obtain the child actor, cast to your flask class, and retain it. Call **Stop Automatic Test**.
4. On initial resource binding and each health/max-health change, compute `clamp(Health / MaxHealth, 0, 1)` after checking MaxHealth is positive, then call **Set Flask Fill Percent**. For example, 60/120 becomes 0.5.
5. Reconnect the reference after replacing the child or respawning. For a shared network-visible flask, perform the fill mutation on authority and enable the optional replication component.

An older `DiegeticHealthFlaskComponent` helper exists, but its current `SetValues` path uses an additive restore call and does not reliably set a partial absolute health value. Use the explicit binding above for this release; see [known limitations](known-limitations.md).

## Change appearance or container shape

Duplicate the selected profile row/table and material instances into your project. Recolor the **body and surface** together, then put both new instances in the row. Change the shell material separately. `LiquidMaterialSlotIndex` identifies the body's liquid material slot; a wrong slot can replace the shell or leave the body unchanged.

A new vessel needs matching geometry, MinZ/MaxZ, center offset, and an `XYScale` curve. Swapping only a mesh is insufficient for tapered or off-center shapes. Follow [Container profiles](container-profiles.md), then [Translucent flasks](translucent-flasks.md) or [Slosh](physics-responsive-slosh.md) for optional variants.

## Choose and maintain bubble presentation

Each native flask owns a **LiquidBubbles** component. **Off** suppresses both material bubble layers and clears particles; **Material** restores the shader layers; **Niagara** suppresses those layers and enables the particle system. Call `SetBubbleMode` rather than managing a second independent emitter beside the flask. This renderer choice does not alter liquid opacity or the gameplay value.

Use the original `DT_FlaskVisuals` for its standard appearance, `DT_FlaskVisuals_Translucent` for ClearBlue/Emerald, or `DT_FlaskVisuals_Niagara` for the 22 showcase variants. The [profile catalog](profile-catalog.md) lists their exact rows, materials, and volumes. Prebuilt translucent graphs retain the compatibility limits described in [Translucent flasks](translucent-flasks.md).

After replacing active body/surface MIDs, call **Refresh Bubbles**. Set ambient shader strength through **Set Material Bubble Opacity** so it survives a mode switch. Reuse a baked volume only when the mesh, liquid material section, height range, and relevant profile geometry still match. New geometry needs a new bake; see [bubble interiors](container-profiles.md#bubble-interiors).
