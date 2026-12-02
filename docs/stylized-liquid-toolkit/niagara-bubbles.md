---
sidebar_label: "Niagara and material bubbles"
---

# Niagara bubbles for 3D liquid

[Manual index](overview.md) · [Demo maps](demo-examples.md) · [Particle material reference](materials/niagara.md)

Every `AFlaskActorBase` / `BP_Flask` has a **LiquidBubbles** component. Select **Bubble Mode: Off / Material / Niagara** on an instance or Blueprint default, or call **Set Bubble Mode** at runtime. Existing material examples retain Material mode; existing assets with the legacy Niagara enable flag retain Niagara mode.

Only one bubble renderer is enabled at a time. **Off** clears Niagara particles and suppresses both ambient and recovery material bubbles. **Material** restores the material's ambient and recovery bubble settings and clears Niagara. **Niagara** suppresses both material bubble layers before emitting particles. Switching modes preserves material opacity and Niagara density independently. Material and Off modes do not tick the bubble component or create a Niagara system.

The legacy **Set Bubbles Enabled** function remains supported: true selects Niagara and false selects Off. Use **Set Material Bubble Opacity** when changing ambient bubble strength in a selectable flask, so the value survives mode changes. Call **Refresh Bubbles** after replacing a flask's visual materials at runtime.

The reusable system is `/StylizedLiquidToolkit/FX/NS_LiquidBubbles`. Its two editable Niagara modules sample the filled interior in three dimensions, then simulate rising bubbles with a small drift. Bubbles fade and die when they approach a wall or the liquid plane. `M_LiquidBubble` renders soft rims and highlight glints without a texture dependency.

| Setting | Native default | Behavior |
| --- | --- | --- |
| Spawn Rate | 14 | Bubbles per second, clamped to 0–64. Zero immediately clears the effect. |
| Rise Speed | 7 | Body-local units per second; authored range 0.1–100. |
| Bubble Size | 0.85 | Diameter in body-local units; authored range 0.05–4. Sprite rendering follows container scale. |
| Bubble Color | (0.55, 0.9, 1, 0.8) | Independent particle tint and opacity. |
| Interior Radius | 0 | Optional extra horizontal radius limit in body-local units. Zero uses the entire mesh-derived volume. |
| Bubble System | Core NS_LiquidBubbles fallback | Optional replacement Niagara system implementing the same exposed parameters. |

The component follows **displayed fill**, including Blueprint timelines and replicated presentation, and reads the active liquid plane from the body material actually applied to the mesh. This keeps particles below the rendered surface even when a Blueprint changes that plane independently of the logical fill. Plane normals are normalized. When the material plane is disabled, the legacy shader's fill interpolation is respected; native slosh state is a fallback before a body material is available. The bubble material also clips pixels against the current world-space liquid plane, covering fill changes between Niagara simulation ticks. Empty flasks and hidden actors clear the system; refill restarts it. Particles attach to the body in local space and are cosmetic client state. Dedicated servers create no Niagara component. Lifetime is bounded at 12 seconds (roughly 768 particles per instance at the maximum rate).

Each visual profile references a `Bubble Volume` asset baked from its flask mesh's liquid material section. The baked distance grid follows the body, neck, bottom and irregular walls. Spawning rejects points without enough wall and surface clearance for the bubble's radius. Rising particles repeat the wall test, so they cannot pass through the shoulder or neck. Grid samples are evaluated as conservative distance bounds rather than interpolated distances, which prevents interpolation from cutting across curved walls. No runtime mesh CPU access or physics collision is required.

When adding or changing a supported plugin flask mesh or its liquid heights, run `StylizedLiquid.BuildBubbleVolumes` in the editor. The shipped builder scans core/demo plugin tables; see [custom-table bake scope](container-profiles.md#bubble-interiors) before using a table under `/Game/`. This bakes interiors and updates the visual data tables in the core and demo plugins. Keep the profile's liquid material slot, surface center and height range correct. Profiles without a valid baked volume do not emit particles. Core volumes live under `/StylizedLiquidToolkit/FX/BubbleVolumes`; volumes for demo assets live under `/StylizedLiquidToolkitDemo/FX/BubbleVolumes`.

`Reset Bubbles` clears and restarts particle history. `Reset Flask Value` also resets bubbles. Use `Set Bubble Mode` for the three-way selector; the legacy `Set Bubbles Enabled` shortcut chooses Niagara or Off. Both paths update component ticking with the effect.

## Demo

The **3D Flask Liquid Tuning** station has a **MODE** pad that cycles Off, Material, and Niagara, and shows the active mode on its pad and status board. Bubble minus/plus controls change material opacity in Material mode or spawn rate in Niagara mode; they leave Off mode off. Reset restores the initial mode, density, opacity, fill, and other tuning values. Featured collection, event, tuning, and physical slosh flasks use Niagara.

Beside the Niagara station, **Bubbles: Two Ways** presents two matched translucent flasks using the same visual profile, color, scale, and 65% fill. The left flask demonstrates Material bubbles; the right demonstrates Niagara bubbles. Each uses only its labeled renderer.

Open `/StylizedLiquidToolkitDemo/Maps/E_NiagaraBubbles` for **Niagara Bubbles | Interactive Station**. Open `/StylizedLiquidToolkitDemo/Maps/E_BubbleComparison` for **Bubbles: Two Ways**, and `/StylizedLiquidToolkitDemo/Maps/E_FlaskTuning` for the interactive mode selector. The Niagara station has Gentle Fizz, Emerald Brew, and Rising Pearls presets, plus six pawn-overlap controls: toggle, density, rise speed, fill down, fill up, and reset.

Reusable demo assets are under `/StylizedLiquidToolkitDemo/FX/Bubbles`, including `BP_NiagaraBubbleFlask` and `DT_NiagaraBubbleProfiles`. The demo disables the material's ambient and recovery bubbles to show the Niagara effect by itself.

Developers can regenerate the shipped Niagara graphs with `StylizedLiquid.BuildNiagaraBubbles`. This rebuilds the generated system/modules; duplicate customized versions before running it.



## Comparison visibility

The matched comparison body uses white `BubbleColor`, `BubbleBrightnessBoost=6`, `AmbientBubbleOpacity=0.9`, `BubbleThreshold=0.42`, and `BubblePatternSoftness=0.1`. Its liquid body opacity remains 0.14 and surface opacity remains 0.45. Bubble brightness and pattern coverage are independent of liquid opacity. The Material flask sits under the Material label; the Niagara flask sits under the Niagara label. Both use the same profile and 65% fill.

The standalone Niagara and physics slosh stations use two control rows separated by 380 cm. The core showcase and standalone slosh flasks feature Niagara bubbles. The AlchemistsHouse scenery and the full development/combat map are not part of the curated example download.

## Release showcase profiles

`/StylizedLiquidToolkit/Data/DT_FlaskVisuals_Niagara` provides 22 translucent Niagara-ready variants of the original flask profiles, preserving vessel geometry, liquid slots, surface curves, and baked volumes. Their material instances are under `LiquidMaterials/NiagaraPresets`. The [46-row profile catalog](profile-catalog.md) and [57-asset material catalog](materials/asset-catalog.md) include these variants alongside the original profiles and presets. Choosing this table alone does not enable particles: select Niagara on LiquidBubbles. The inherited prebuilt translucent masters retain the [documented plane/slosh limitations](translucent-flasks.md). The standalone physical slosh profiles use matching translucent variants. The tuning map uses the `ClearBlue` row of `DT_FlaskVisuals_Translucent`.

## Packaging and map-only cooking

The default Niagara system and its particle material are loaded by native code.
The core plugin's editor module registers an Unreal cook callback that explicitly
includes `/StylizedLiquidToolkit/FX/NS_LiquidBubbles` and
`/StylizedLiquidToolkit/FX/M_LiquidBubble`. Their dependencies are cooked normally.
This works in a project using only the core plugin, without Cook All or the demo
plugin. The editor module is used during cooking and is excluded from the game.

The companion example project also includes these packaging settings in
`Config/DefaultGame.ini`, matching the full E_Demo build:

```ini
[/Script/UnrealEd.ProjectPackagingSettings]
+DirectoriesToAlwaysCook=(Path="/StylizedLiquidToolkit/FX")
+DirectoriesToAlwaysCook=(Path="/StylizedLiquidToolkitDemo/FX")
```

Keep the core plugin enabled while cooking. The default effect does not require
Cook All. Baked interior volumes follow the visual data table references.
If a custom replacement effect is selected only from a runtime string, include
that custom asset using a tracked reference or your own cooking rule.

An older build may report `NS_LiquidBubbles` missing from disk even though it
works in the editor. Rebuild the package with this updated plugin or the explicit
FX folder settings above. Restarting an existing executable cannot add omitted
cooked assets.
