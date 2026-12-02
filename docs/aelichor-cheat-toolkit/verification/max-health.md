---
sidebar_label: "MaxHealth and HUD"
---

# MaxHealth Attributes and HUD verification

:::note Release verification record

This page preserves the release test results and their stated scope. Lyra-specific HUD changes, test fixtures, automation scripts, and evidence paths refer to the publisher's test project; they are not included in the code-only plugin. See [packaging compatibility](/docs/aelichor-cheat-toolkit/verification/packaging) for engine-specific build coverage.

:::

Verified November 19, 2026 (America/Chicago), Unreal Engine 5.8.4,
Win64 Development Editor, in Expanse Elimination with D3D12 rendering enabled.

## Behavior

In the Toolkit's Attributes tab, edit **Max Health** and click **Set** or **Add**.
The **Base** column is the authoritative runtime base value. **Current** includes
active gameplay effects, and **Default** remains the class-default reset value
(100 for Lyra's health set). A tooltip now explains these fields. Editable numbers
do not contain thousands separators, so a value such as 1000 can be submitted again.

Increasing MaxHealth preserves current HP. With Health 100 and MaxHealth 200,
the bar is half full and the number is 100. Set the Health base value in Attributes to fill
health to the new maximum. Decreasing MaxHealth clamps HP to the new cap; Lyra
clamps the minimum MaxHealth to 1. Command results now report the actual applied
base/current values after clamping.

## Implementation

- `Content/UI/Hud/W_Healthbar.uasset`: both animated fill calculations divide by
  the live MaxHealth instead of 100. Initialization reads live normalized health
  and actual HP, including after pawn replacement. A validity guard defers visual
  initialization when Construct runs before a health component exists.
- `Source/LyraGame/Character/LyraHealthComponent.cpp`: initial max-health events
  contain MaxHealth, and max-only edits notify existing health HUD listeners.
- `Plugins/AelichorCheatToolkit/Source/AelichorCheatToolkit/Private/UI/CheatMenuWidget.cpp`:
  ungrouped numeric input and field explanation.
- `Plugins/AelichorCheatToolkit/Source/AelichorCheatToolkit/Private/CheatBridge.cpp`:
  results report actual applied attribute values.

The existing authoritative GAS mutation and permission validation remain in use.
No temporary gameplay provider or editor repair utility is required at runtime.

## Validation

The final rendered standalone console suite passed **4/4 tests**. Its new
`Lyra.Cheats.Console.MaxHealth` test sends the same commands as the menu buttons,
then checks GAS base/current values, the authoritative Attributes snapshot, the
material actually displayed by the health-bar image, and the numeric HP target.

| Operation | MaxHealth | HP | Fill |
| --- | ---: | ---: | ---: |
| Set maximum 200 | 200 | 100 | 0.5 |
| Add 300 | 500 | 100 | 0.2 |
| Set health 200 | 500 | 200 | 0.4 |
| Set maximum 1000 | 1000 | 200 | 0.2 |
| Lower maximum to 50 | 50 | 50 | 1 |
| Set maximum 0 (clamped) | 1 | 1 | 1 |
| Reset maximum | 100 | 1 | 0.01 |
| Set Health to 100 | 100 | 100 | 1 |
| Set maximum 200 | 200 | 100 | 0.5 |
| Set Health to 200 | 200 | 200 | 1 |
| Normal automatic respawn with raised maximum | 200 | 200 | 1 |

An earlier separate rendered listen server and remote client passed **79/79 checks** over
loopback UDP port 7797. Both players edited their own attributes through
`UCheatLocalPlayerSubsystem::SendCommand`, matching the menu buttons. Checks verify
the actual RPC result, base/max/HP on both machines, the owner's real HUD fill and
HP number, and absence of Blueprint runtime warnings at startup and during edits.
Remote access was enabled in memory for the disposable test; other-player/global
permissions stayed disabled. No persistent settings were changed by the runner.

Direct UI verification used the actual Attributes text box and Set button:
200 produced Base/Current 200 and a half-full bar at 100 HP; 1000 produced
Base/Current 1000 and a tenth-full bar. Clicking Set again preserved 1000.

The current standalone evidence, including normal automatic respawn with a
raised maximum, is in `Saved/Automation/AelichorRespawnRemoval/2026-11-19/`:

- `Standalone/index.json` and `Standalone.log`.
The earlier 79-check rendered network pass remains in
`Saved/Automation/AelichorToolkitScope/2026-11-19/MaxHealth/`.
The original direct Attributes UI check is preserved in
`Saved/Automation/AelichorMaxHealth/2026-11-19/Manual/`: Base/Current 200, HP 100,
displayed fill 0.5. This scope update preserves that health-bar fix.

The broader 19-command multiplayer matrix is documented separately in
`10_MultiplayerConsoleVerification.md`; this pass focuses on MaxHealth and HUD
replication. The refill utility has been removed; tests now use direct attribute
edits to set Health to its maximum. Dedicated servers, WAN latency/loss, and Shipping packaging were
not tested in this pass.

## Reproduce

Build `LyraEditor Win64 Development` first. In a disposable rendered standalone
Expanse Elimination game, use:

```text
-ExecCmds="t.IdleWhenNotForeground 0,Automation RunTests Cheats.Console"
-TestExit="Automation Test Queue Empty"
```

With Python 3 available, run the focused rendered multiplayer checks from the
project root, supplying a fresh output directory:

```powershell
python Source/LyraGame/Tests/Multiplayer/run_max_health_network.py Saved/Automation/MaxHealth-NewRun
```

The runner uses the neighboring `run_multiplayer.py` coordinator and matching
installed Unreal Editor. The opt-in development test subsystem observes real
gameplay; it is inactive without its explicit harness/report launch flags.
