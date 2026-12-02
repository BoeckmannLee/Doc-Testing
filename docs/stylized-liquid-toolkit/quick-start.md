---
sidebar_label: "Quick start"
---

# Quick start

[Manual index](overview.md)

## Install the core plugin

1. Close Unreal Editor. Extract the core ZIP so the descriptor is at `YourProject/Plugins/StylizedLiquidToolkit/StylizedLiquidToolkit.uplugin`. Avoid an extra nested `StylizedLiquidToolkit` directory.
2. Open the project with Unreal Engine 5.8 and enable **Stylized Liquid Toolkit** under Edit > Plugins if necessary. Restart when requested. Source distributions require a working Unreal C++ toolchain; let the editor rebuild modules or build the project's Editor target.
3. In the Content Browser settings, enable **Show Plugin Content**. Browse **StylizedLiquidToolkit Content**. Assets referenced in this manual begin with `/StylizedLiquidToolkit/`.
4. Open `/StylizedLiquidToolkit/Examples/E_ToolkitDemo`. Play to explore the core showcase. Duplicate assets into your own project's content before changing them.

The core needs neither StylizedLiquidToolkitDemo nor GameplayAbilities. Installing the example project's optional GAS plugin is described separately in [GAS integration](gas-integration.md).

## Make a liquid HUD

1. Find **W_LiquidHealthBar** under the core plugin's UI content. Create it from your local PlayerController with **Create Widget**, set Owning Player, retain the return value, and call **Add to Viewport**.
2. Call **Reset Transition History**, then **Set Manual Values** with Current = `75`, Maximum = `100` on that widget.
3. From your health-change event, call **Set Manual Values** again with the new current/maximum pair. Try `50 / 100`, `80 / 100`, then `100 / 100`.
4. Expect half, four-fifths, and full liquid targets, with the configured transition and feedback. Call on changes rather than rebuilding the widget every frame.

See [UI integration](ui-integration.md) to change its Image material, add text/animations, or connect a provider.

## Make a world flask

1. Create a **child Blueprint** of `/StylizedLiquidToolkit/Blueprint/BP_Flask` in your game content. Open **Class Defaults**; the `VisualTable` property is a class-default setting.
2. Set **Visual Table** to `/StylizedLiquidToolkit/Data/DT_FlaskVisuals` and **Flask Row Name** to `SM_Potion_1`. The parent has an empty row name: selecting a valid row is required.
3. Set **Maximum Flask Value** = `100`, **Initial Flask Value** = `100`, and **Run Automatic Test** = false. Compile, save, and place your child in the level.
4. In a local gameplay event, call **Set Flask Fill Percent** = `0.75` on the placed actor. Or call **Set Flask Value** = `75` when its maximum is 100.
5. Try **Apply Flask Damage** = `25`, **Apply Flask Restore** = `10`, then **Reset Flask Value**. These amounts use raw flask units, while the fill-percent call uses `0..1`.

The flask is a visual resource container. Connect it to your gameplay resource explicitly; changing it does not change your character's health. [World-space containers](world-space-containers.md) covers attachment and presentation details.

## Open the companion examples

1. Extract the example-project ZIP to a short writable path. Install the same core version in its `Plugins/StylizedLiquidToolkit` directory, then open `StylizedLiquidExamples.uproject` and build the Editor target if prompted.
2. Browse `/StylizedLiquidToolkitDemo/Maps/` for `E_NiagaraBubbles`, `E_BubbleComparison`, `E_FlaskTuning`, `E_BrewingCauldron`, `E_PhysicalSlosh`, `E_SloshStation`, or `E_Multiplayer`. See the [demo map guide](demo-examples.md) for their purposes. The multiplayer map requires a multi-player PIE session to demonstrate replication.
3. Keep **StylizedLiquidToolkitGAS** and **GameplayAbilities** disabled unless following the GAS guide. The examples do not include the core a second time.

The demo plugin includes development controls/readouts that are omitted from Shipping. Runtime slosh and replication are core features and remain available.

## Add Niagara bubbles to a flask

1. Use your BP_Flask child and set **Visual Table** to `/StylizedLiquidToolkit/Data/DT_FlaskVisuals_Niagara`, **Flask Row Name** to `SM_Potion_1`, Maximum Flask Value to `100`, and Initial Flask Value to `65`. Disable Run Automatic Test.
2. Select its **LiquidBubbles** component and set **Bubble Mode** to **Niagara**. Compile, place, and play. The supplied row already references a matching baked interior volume.
3. Switch to **Material** to compare the shader effect, or **Off** to suppress both renderers. Use **Set Bubble Mode** at runtime; use **Set Material Bubble Opacity** to retain ambient material strength across mode changes.
4. Tune Spawn Rate, Rise Speed, Bubble Size, and particle Bubble Color on LiquidBubbles. These controls do not change liquid body/surface opacity.

The native default is Material; featured examples select Niagara explicitly. The table selects geometry and appearance, while Bubble Mode selects the renderer. See [Niagara bubbles](niagara-bubbles.md) for custom interiors and material compatibility.

## Package an example

Select the maps you intend to include and cook/package for Win64 with the current core plugin enabled. Its editor module includes the default Niagara system and particle material during a normal map-only cook; **Cook All is not required**. The companion project's `DefaultGame.ini` also explicitly includes both plugins' FX directories. Use a Development build to retain the slosh station and its demonstration motion. See [packaging details](niagara-bubbles.md#packaging-and-map-only-cooking).
