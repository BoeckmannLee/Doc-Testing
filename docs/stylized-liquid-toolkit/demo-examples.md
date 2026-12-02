---
sidebar_label: "Demo maps"
---

# Demo maps and the companion plugin

[Manual index](overview.md) · [Quick start](quick-start.md)

The core ZIP contains the standalone toolkit showcase. The example-project ZIP adds **StylizedLiquidToolkitDemo** and the optional **StylizedLiquidToolkitGAS** source plugin. Install the matching core into the example project before opening it; GAS remains optional.

| Map | Plugin | What to learn |
| --- | --- | --- |
| `/StylizedLiquidToolkit/Examples/E_ToolkitDemo` | Core | Explore the toolkit's authored visual examples |
| `/StylizedLiquidToolkitDemo/Maps/E_Multiplayer` | Demo | Shared world fill and owner-only local HUD presentation; use multiplayer PIE |
| `/StylizedLiquidToolkitDemo/Maps/E_PhysicalSlosh` | Demo | Motion-responsive cosmetic liquid tilt and matched surface geometry |
| `/StylizedLiquidToolkitDemo/Maps/E_SloshStation` | Demo | Inspect the slosh demonstration station and its development controls |
| `/StylizedLiquidToolkitDemo/Maps/E_NiagaraBubbles` | Demo | Gentle Fizz, Emerald Brew, Rising Pearls, and six walk-up controls |
| `/StylizedLiquidToolkitDemo/Maps/E_BubbleComparison` | Demo | Matched Material and Niagara flasks with brighter white material bubbles |
| `/StylizedLiquidToolkitDemo/Maps/E_FlaskTuning` | Demo | Off / Material / Niagara selector and mode-aware bubble controls |
| `/StylizedLiquidToolkitDemo/Maps/E_BrewingCauldron` | Demo | Animated brewing cauldron with three staggered rising and popping bubbles |

See [Niagara and material bubbles](niagara-bubbles.md) for renderer exclusivity, the rendered-surface clipping fix, and baking custom flask interiors. Featured 3D flasks use Niagara; the comparison offers both implementations.

For multiplayer, start with two players in Listen Server mode. Mutate liquid from authority and compare the world fill across views. Then test separate-process clients, late joining, and relevance changes using [Multiplayer](multiplayer.md). The HUD observes the owning player's replicated resource; the widget itself is local.

For slosh, play the example map and compare motion/settling at several fill levels. [Physics-responsive slosh](physics-responsive-slosh.md) explains adding the component to your own BP_Flask child, tuning spring response, and limiting tilt for custom vessels. Near-full surface hiding and conservative headroom limits are intentional profile behavior.

Demo helpers/readouts are development conveniences; some are compiled out of Shipping. Integrate the core runtime components and your own game controls for a shipped product. The demo plugin is not required for a liquid HUD or flask in your own game. It does not provide a combat/health authority system. The optional GAS adapter is documented in [GAS integration](gas-integration.md).

The curated example distribution uses the exact map paths above. Search for these names under Show Plugin Content rather than relying on map or folder names from a development project.

## Try the current interactive stations

- **Physics-Responsive Slosh:** watch the bottles travel left to right and compare the liquid tilt and settling at several fill levels. The station's two ground-control rows are separated by 380 cm. Use PIE or a Development executable: its station/containers are hidden in Shipping and the demo motion component does not tick there.
- **Niagara Bubbles:** walk onto the six pads to toggle the effect, change density or rise speed, lower/raise fill, and reset. Its two control rows are also separated by 380 cm. Gentle Fizz, Emerald Brew, and Rising Pearls show different particle settings.
- **Bubbles: Two Ways:** Material is on the left, Niagara on the right. The flasks share profile, color, scale, and 65% fill. Brighter white material bubbles improve visibility while body/surface opacity stays at 0.14/0.45. Only the labeled renderer runs in each flask.
- **3D Flask Liquid Tuning:** the MODE pad cycles Off, Material, Niagara. Bubble minus/plus adjusts ambient material opacity or Niagara spawn rate according to the active mode. Off remains off. Reset restores the starting mode and settings.
- **Brewing Cauldron:** inspect the animated liquid and three staggered bubbles rising and popping. This authored cauldron effect is separate from the flask component's baked-volume system.

## Playable showcase and trailer

The [demo downloads](https://drive.google.com/drive/folders/1CbMPH-zn5VHEeJ0RPiMiKSrZxtyVsx2Q?usp=sharing) provide the standalone Windows **E_Demo** showcase. The Fab example-project download supplies the curated source maps listed above. The full development E_Demo and AlchemistsHouse scenery are not included as source maps in that download.

The current showcase uses Niagara for its featured 3D liquids, including the potion collection and surface-liquid events. The [trailer](https://youtu.be/oOJ-zxo3YiM) includes the new slosh, Niagara, comparison, and brewing cauldron scenes. Its latest cut uses closer left-to-right slosh footage and refreshed AlchemistsHouse views; the witch cauldron and lava pit shots were removed.
