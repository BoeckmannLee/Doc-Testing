---
sidebar_label: "AI pause"
---

# Provider-free AI pause verification

:::note Release verification record

This page preserves the release test results and their stated scope. Lyra-specific HUD changes, test fixtures, automation scripts, and evidence paths refer to the publisher's test project; they are not included in the code-only plugin. See [packaging compatibility](/docs/aelichor-cheat-toolkit/verification/packaging) for engine-specific build coverage.

:::

Verified November 19, 2026 (America/Chicago), Unreal Engine 5.8.4, Win64
Development Editor, in Expanse Elimination.

## Cause

The old utility called `UBrainComponent::PauseLogic` only. In Unreal's behavior
tree implementation this pauses decision updates and blackboard notifications,
but active auxiliary services can still tick. Lyra's `BTS_Shoot` service sends
`InputTag.Weapon.Fire` from its tick. Active navigation is handled independently
by the path-following component, so a previously requested move also continued.

## Change

The built-in utilities now use an internal authority-side world subsystem,
`UCheatAIPauseSubsystem`. It implements no provider interface and requires no
project registration, adapter, behavior-tree edits, or Blueprint changes.

PauseAI saves each brain's original tick flags and logic-pause ownership, pauses
logic, and holds brain ticking disabled. It temporarily holds tick eligibility
disabled too, because behavior-tree callbacks can otherwise call ScheduleNextTick
and re-enable component ticking. Active path requests are paused with velocity
reset, retaining their IDs. Pawn movement changes force a network update.

ResumeAI restores the original tick flags and only the logic pause owned by the
toolkit. It resumes a saved move only if its request ID is still current and its
status remains paused. It preserves independent pauses and avoids restarting
stopped/dead trees. Repeating PauseAI does not overwrite the saved original state.
The subsystem includes new AI while paused and restores owned state if the
toolkit is disabled during gameplay.

## Verification

Final results: **76/76 focused rendered checks**, **319/319 multiplayer matrix
checks**, and **4/4 standalone console tests** passed.

The focused rendered test uses a real equipped Lyra bot, a genuine navigation
request, and an opt-in transient behavior tree with a firing service that sends
the same gameplay event as Lyra's shooting service. It verifies actual magazine
ammo consumption before/after pause in addition to service ticks. No provider or
map asset is installed. The test session and its transient tree are disposable.

Checks cover server- and client-issued commands, immediate brain/tick/path/velocity
state, a two-second hold with no server/client positional drift or further fire
events/ammo consumption, tick-enable callback resistance, repeated pause/resume,
the same move request resuming, firing/movement returning, independent-pause
ownership, and restoration after toolkit disable/re-enable.

See `Saved/Automation/AelichorAIPause/2026-11-19/` for the final summaries,
request/response transcripts and game logs. The console command count remains 19.

## Reproduce

Build LyraEditor Win64 Development and run from the project root with a fresh
output directory:

```powershell
python Source/LyraGame/Tests/Multiplayer/run_ai_pause_network.py Saved/Automation/AIPause-NewRun
```

The focused runner opens rendered listen-server/client processes on loopback UDP
port 7798 and closes its own processes when finished. The normal 19-command
multiplayer matrix uses port 7797. Test fixtures require explicit development
harness flags and are inactive in normal gameplay and Shipping.

## Scope

This pauses brain-driven decisions/services and path-following movement while
the rest of the world continues. Already emitted projectiles/effects remain in
the world. Attacks driven entirely by independent timers, physics, ability tasks,
or custom systems outside the AI brain require those systems' own pause or
cancellation handling. The verified Lyra service-driven weapon fire needs no
provider. Dedicated servers, WAN latency/loss, and Shipping packaging were not
tested in this pass.
