---
sidebar_label: "UI integration"
---

# UI integration

[Manual index](overview.md) · [Material reference](material-parameters.md) · [Value sources](value-sources.md)

## Supply values from gameplay

Create **W_LiquidHealthBar** on the owning local player, retain its reference, and add it to the viewport. Set **Source Mode** to **Manual** for explicit updates. The shipped widget defaults to 100/100; the native base class alone defaults to 0/0.

On initial binding, call `ResetTransitionHistory()`, then `SetManualValues(Current, Maximum)`. On each later resource change, call `SetManualValues` with the updated pair. A maximum-value change also needs an update, even if current did not change. `SetManualValues` disconnects an installed value provider and switches to Manual.

For example, a character's `OnHealthChanged` event should send `Health` and `MaxHealth` to the widget. The widget derives `clamp(Current / Maximum, 0, 1)`. Current is clamped nonnegative but is not capped to maximum: 125/100 may show `125 / 100` while the liquid remains full. Maximum at or below the implementation's small positive tolerance is invalid and produces zero fill with low/full states cleared. Do not supply zero maximum as a normal initialized stat.

`SetManualValues(..., false)` suppresses the optional refill/full feedback branch; it still updates material fill/event inputs and persistent states. To establish a fresh sample without an initial pulse, use `ResetTransitionHistory` before that sample. Avoid repeatedly resetting history during normal damage or recovery.

## Build your own widget

Create a Widget Blueprint whose parent is **LiquidStatWidget**. Add an Image with **Is Variable** enabled and the exact name **LiquidImage**. Assign a UI-domain liquid material to its Brush, preferably an instance you created in your game content from `/StylizedLiquidToolkit/UI/Materials/MI_UI_Liquid_Stat`.

Despite its `MI_` prefix, `MI_UI_Liquid_Stat` is a **Material**, so right-click it and create a Material Instance for your preset. The native widget obtains a per-widget MID from the Image; cache that MID with **Get Or Create Liquid Material** when changing appearance at runtime. Reuse it instead of creating MIDs every update. Make sure the Image's brush actually contains the desired material before requesting the MID.

These bindings are optional; a missing binding removes that visual part but does not invalidate the value source:

| Exact name | Designer type | Purpose |
| --- | --- | --- |
| `LiquidImage` | Image | Material-backed liquid |
| `FillProgressBar` | Progress Bar | Plain fill fallback/accessibility presentation |
| `ValueText` | Text Block | Current/maximum text |
| `PercentText` | Text Block | Normalized percentage |
| `LowWarningIndicator` | Widget | Low-state indicator |
| `FullStrengthIndicator` | Widget | Full-state indicator |
| `LowWarningAnimation` | Widget animation | Optional looping warning |
| `FullStrengthAnimation` | Widget animation | Optional full-entry feedback |
| `RefillAnimation` | Widget animation | Optional meaningful-refill feedback |

## Thresholds and events

| Native setting | Default | Meaning |
| --- | --- | --- |
| Low Warning Enter Percent | 0.25 | Enter low at or below this fill |
| Low Warning Exit Percent | 0.30 | Exit low once fill rises above this value |
| Warn At Zero | false | Whether an empty/dead state still shows low warning |
| Full Strength Enter Percent | 0.999 | Enter full at or above this fill |
| Full Strength Exit Percent | 0.995 | Leave full below this fill |
| Minimum Refill Effect Percent | 0.0025 | A normalized gain must exceed this to trigger refill feedback |
| Display Fractional Digits | 0 | Decimal places for value text, configurable 0..3 |

Different enter/exit thresholds prevent flicker near a boundary. Bind **OnLanternUpdated**, **OnLowWarningChanged**, **OnLanternRefilled**, and **OnFullStrengthReached** for game-authored sound/animation. The `Lantern` delegate names are retained API names and also apply to non-lantern widgets. The initial accepted sample emits the update event, may establish low warning, and suppresses refill/full one-shots.

## Custom masks, logos, and feedback

Use a Material Instance's `ChamberMask` texture for the intended fill shape. Preserve its authored liquid region and alpha/channel usage when replacing it; test a simple high-contrast mask first. UI coordinates use normalized UVs; the shader handles fill inside that region. Change the frame artwork separately in UMG. [Appearance recipes](appearance-recipes.md) explains common adjustments.

The widget drives fill, timestamps, damage/refill strengths, and low/full state. Author colors, mask textures, foam widths, and idle motion in the material instance. Manual writes to driven parameters are overwritten by later value updates. `FillDelta`, `CurrentValue`, and `MaximumValue` are extra native writes for custom shaders; **none is an exposed parameter in the shipped masters**.

The current UI event writer uses process real time, while the shipped material Time nodes use game time (`Ignore Pause=false`). If you customize event envelopes or observe pause/origin-related timing offsets, align the material and writer clocks; see [known limitations](known-limitations.md). This clock distinction does not change the normalized value calculation.

## Respawn and multiplayer

For providers, call `SetValueSource` again with the replacement context after possession or resource replacement. `GetValueSource` returns the installed, possibly duplicated provider. Widgets are local presentation objects: create them only on the owning local controller and observe already replicated values or the owner-only resource component. See [Multiplayer](multiplayer.md) and [GAS integration](gas-integration.md).
