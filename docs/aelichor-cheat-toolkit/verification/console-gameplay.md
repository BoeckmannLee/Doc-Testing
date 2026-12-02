---
sidebar_label: "Console gameplay"
---

# Console command gameplay verification

:::note Release verification record

This page preserves the release test results and their stated scope. Lyra-specific HUD changes, test fixtures, automation scripts, and evidence paths refer to the publisher's test project; they are not included in the code-only plugin. See [packaging compatibility](/docs/aelichor-cheat-toolkit/verification/packaging) for engine-specific build coverage.

:::

Verified November 19, 2026 (America/Chicago), Unreal Engine 5.8.4, Win64
Development Editor, in a rendered Expanse Elimination game.

The toolkit now contains three pages: **Attributes**, **Inventory**, and
**Utilities**, and registers **19 console command names**. The Run page,
built-in run/director controls and sample Elimination director, refill-vitals,
cooldown-reset, pickup-cleanup, and forced-respawn cheats have been removed. Generic provider console commands are removed; the public integration API remains.
Pause is available on Utilities and its existing hotkey.

## Results

The rendered suite passed **4/4 tests**, with zero test errors or warnings:

- `Aelichor.Cheats.Console.Coverage`: exactly 19 unique registered cheat commands
  and absence of retired registrations, including forced respawn and both generic provider commands.
- `Aelichor.Cheats.Console.Validation`: numeric, quantity, location and target
  parsing, invalid inputs, and the dedicated fixed pause route.
- `Lyra.Cheats.Console.InGame`: real health edits and HUD notifications, GAS
  immunity, tags, inventory stack quantities/removal, collision-checked teleport,
  pause/time controls, real AI brains, tagged enemy death, invalid targets,
  KillSelf and normal automatic respawn, no RunDirector registration, and raw-RPC rejection of removed
  utility operations.
- `Lyra.Cheats.Console.MaxHealth`: authoritative base/current values, snapshots,
  the actual displayed material and HP number, clamping, direct Health edits,
  and normal automatic respawn with a raised maximum.

Prior UI testing confirmed the three-page layout and the Utilities pause button.
Force Respawn has now been removed from the Slate Utilities page, console
registration, server handler, and Lyra integration. The current tests reject
its raw bridge request and wait for normal Elimination automatic respawn.

Evidence: `Saved/Automation/AelichorAIPause/2026-11-19/Standalone/index.json`,
`Standalone.log`. The earlier menu layout/pause UI check is preserved under
`Saved/Automation/AelichorToolkitScope/2026-11-19/ManualUI/`.

## Reproduce

Build `LyraEditor Win64 Development`, then launch a disposable game with:

```text
/ShooterMaps/Maps/L_Expanse?Experience=B_ShooterGame_Elimination
-game -windowed -ResX=1280 -ResY=720
-ExecCmds="t.IdleWhenNotForeground 0,Automation RunTests Cheats.Console"
-TestExit="Automation Test Queue Empty"
```

Tests mutate the disposable game's inventory, health, AI, and player lifecycle.
See [Multiplayer Console Verification](/docs/aelichor-cheat-toolkit/verification/multiplayer-console)
for the two-process matrix.
