---
sidebar_label: "Menu input lock"
---

# Toolkit gameplay input lock verification

:::note Release verification record

This page preserves the release test results and their stated scope. Lyra-specific HUD changes, test fixtures, automation scripts, and evidence paths refer to the publisher's test project; they are not included in the code-only plugin. See [packaging compatibility](/docs/aelichor-cheat-toolkit/verification/packaging) for engine-specific build coverage.

:::

Verified November 19, 2026 (America/Chicago), Unreal Engine 5.8.4, Win64
Development Editor, in Expanse Elimination.

## Behavior

Opening the toolkit always blocks local gameplay movement, camera look, and
actions. UI-only viewport input keeps the menu interactive, while a highest
priority blocking input component prevents unhandled UI inputs reaching
gameplay bindings, including Enhanced Input. The former optional
`bBlockMovementWhileOpen` setting has been removed.

Opening flushes pressed hardware keys, consumes pending movement input, stops
current movement/jump input, and releases/cancels GAS abilities whose input is
held. Passive death/auto-respawn abilities keep running. If the project defines
`Gameplay.AbilityInputBlocked`, the toolkit adds one local loose-tag count for
the duration of the lock. Lyra now clears its queued/held ability handles
synchronously when that tag is added, including when input processing is paused.
The plugin has no Lyra dependency and needs no provider for its input lock.

The lock follows controller/pawn/ASC changes, reasserts movement/look guards
after Unreal resets them on respawn, and restores its UI-only mode if another
UI changes it. Close/disable/deinitialization flush input again, remove the
blocking component and owned tag count, and restore cursor and viewport state.
Existing independent movement/look locks and ability-input blocks are preserved.
Menu-key repeats do not repeatedly toggle the window.

This blocks the local player's controls while the rest of the world continues;
it does not grant immunity or pause other players, physics, or existing effects.
Toolkit buttons still execute their intended authoritative cheat operations.

## Results

- Build: LyraEditor Win64 Development succeeded.
- **131/131 focused rendered multiplayer checks** (93 input checks plus 38
  lifecycle checks) passed on separate listen-server and remote-client processes.
- **319/319 existing 19-command multiplayer and permission checks** passed.
- **4/4 standalone console/MaxHealth automation tests** passed without warnings.
- Manual rendered UI verification passed: hotkey opening/closing, text entry,
  MaxHealth Set button with base/current and HUD refresh, Escape, and Close.

Focused checks prove real held movement and weapon fire before opening, zero
velocity and no ammo consumption while open, blocked fresh movement/jump/crouch/
reload/fire and camera/gamepad axes through viewport and controller routes, and
normal movement/fire after close. They also check repeated open/close cycles,
independent input-lock/tag ownership, another UI changing input mode, toolkit
disable/re-enable, and ordinary death/auto-respawn with the menu still open.
The respawn test caught Unreal resetting controller ignore-input counters; the
final implementation reapplies a lost guard without accumulating per-frame counts.

Reports, request/response transcripts and game logs are under
`Saved/Automation/AelichorMenuInput/2026-11-19/`. Final automated results are in
`Rendered-Final`, `Multiplayer-Final`, and `Standalone-Final`; earlier directories
retain development-test evidence. The console command count remains 19.

## Reproduce

After building LyraEditor Win64 Development, run from the project root with a
fresh output directory:

```powershell
python Source/LyraGame/Tests/Multiplayer/run_menu_input_network.py Saved/Automation/MenuInput-NewRun --lifecycle
```

The focused runner uses rendered games on loopback UDP port 7799 and closes its
own processes when finished. Optional `--hold` keeps them open for manual UI
verification until `release.txt` is created in the report directory. The native
fixtures require explicit development harness flags and are inactive in normal
gameplay and Shipping. Dedicated servers, split-screen, WAN latency/loss, and
Shipping packaging were not tested in this pass.
