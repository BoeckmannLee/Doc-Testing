---
sidebar_label: "Stylized Liquid Toolkit"
slug: /stylized-liquid-toolkit
---

# Stylized Liquid Toolkit

Version **1.0.1**, Unreal Engine **5.8**, validated on **Windows x64**. This manual describes the Fab release content, whose package mount is `/StylizedLiquidToolkit`. Some older project copies use different folder names.

Start with [Quick start](quick-start.md), or [download the complete offline manual](pathname:///downloads/stylized-liquid-toolkit/Manual.html). Once saved, the manual needs no web connection. The [downloads page](downloads.md) includes the original Markdown, material inventory, and notices.

## Learn and build

| Guide | What you will do |
| --- | --- |
| [Quick start](quick-start.md) | Install the core, open examples, and create your first liquid widget and flask |
| [Demo map guide](demo-examples.md) | Explore bubbles, tuning, slosh, multiplayer, and brewing cauldron examples |
| [UI integration](ui-integration.md) | Display health, mana, progress, or another value in UMG |
| [World-space containers](world-space-containers.md) | Configure a flask, change its fill, and attach it to a character |
| [Container profiles](container-profiles.md) | Add a custom vessel, matched cap, and fill-to-width curve |
| [Materials and variables](material-parameters.md) | Choose a shader and look up exact parameter names, meanings, defaults, and ownership |
| [Appearance recipes](appearance-recipes.md) | Recolor liquid, tune foam/bubbles/waves, and make a logo fill |
| [Translucent flasks](translucent-flasks.md) | Use the shipped translucent variants or generate new ones |
| [Niagara and material bubbles](niagara-bubbles.md) | Switch exclusive bubble modes, bake interiors, and compare both effects |
| [Physics-responsive slosh](physics-responsive-slosh.md) | Add motion-responsive tilt and tune its limits |
| [Value sources](value-sources.md) | Connect an event-driven resource system |
| [GAS integration](gas-integration.md) | Bind arbitrary Gameplay Ability System attributes using the optional adapter |
| [Multiplayer](multiplayer.md) | Replicate world fill and feed an owner-only HUD |
| [API reference](api-reference.md) | Find the native classes, Blueprint calls, delegates, and source headers |
| [Troubleshooting](troubleshooting.md) | Diagnose missing visuals, incorrect fill, effects, and integration problems |
| [Known limitations](known-limitations.md) | Check the current release's material, helper, and geometry constraints |

## What is included

**StylizedLiquidToolkit** is the standalone core: UI shaders/widgets, world container shaders/meshes/profiles, local value presentation, optional world replication and cosmetic slosh. It does not require GAS. The core ZIP also contains `/StylizedLiquidToolkit/Examples/E_ToolkitDemo`.

The separate **example project** requires the matching core installed in `Plugins/StylizedLiquidToolkit`. Its **StylizedLiquidToolkitDemo** plugin supplies curated bubble, tuning, multiplayer, slosh, and brewing cauldron maps. Its **StylizedLiquidToolkitGAS** plugin supplies the optional attribute adapter. GAS and GameplayAbilities are disabled in the example project by default. These are companion downloads for one product.

The core shader reference covers **57 material assets: 20 Materials and 37 Material Instances**, with **188 distinct exposed parameter names**, plus **46 container profile rows** across the original, translucent, and Niagara tables. Demo-plugin materials and profiles are additional. The complete machine-readable export is [MaterialInventory.json](pathname:///downloads/stylized-liquid-toolkit/MaterialInventory.json); the human-readable [asset catalog](materials/asset-catalog.md) includes every material and instance override. The Niagara particle material is included in the inventory; its clipping parameters are listed in [Niagara material variables](materials/niagara.md), and component controls are explained in [Niagara bubbles](niagara-bubbles.md). Stored preview defaults are distinct from recommended gameplay input.

## Product links and notices

[Fab listing](https://www.fab.com/listings/f0b06094-1a21-48d9-949a-8b39110b206d) · [Demo downloads](https://drive.google.com/drive/folders/1CbMPH-zn5VHEeJ0RPiMiKSrZxtyVsx2Q?usp=sharing) · [Trailer](https://youtu.be/oOJ-zxo3YiM)

See [third-party notices](third-party-notices.md) and [texture provenance](pathname:///downloads/stylized-liquid-toolkit/TextureProvenance.txt). Public documentation: [Stylized Liquid Toolkit manual](/docs/stylized-liquid-toolkit). This manual is also included in both product downloads.

## Latest release updates

- Choose **Off / Material / Niagara** on each 3D flask. The component keeps material and Niagara bubbles mutually exclusive, including recovery bubbles.
- Compare matched flasks in **Bubbles: Two Ways**. Material bubbles use brighter white highlights without raising liquid opacity; each effect matches its label.
- Featured 3D collection, event, tuning, and slosh flasks use Niagara. Bubble containment follows the rendered liquid plane and baked interior walls.
- The standalone bubble and slosh stations have wider spacing between control rows. The companion project includes the bubble comparison, tuning, and brewing cauldron maps.
- Normal map-only cooking now includes the core Niagara system and particle material automatically. Rebuild older executables to pick up this fix.

Reviewed against the current 1.0.1 release assets and source on **November 21, 2026**.
