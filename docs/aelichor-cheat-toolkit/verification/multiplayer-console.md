---
sidebar_label: "Multiplayer console"
---

# Multiplayer console verification

:::note Release verification record

This page preserves the release test results and their stated scope. Lyra-specific HUD changes, test fixtures, automation scripts, and evidence paths refer to the publisher's test project; they are not included in the code-only plugin. See [packaging compatibility](/docs/aelichor-cheat-toolkit/verification/packaging) for engine-specific build coverage.

:::

Verified November 19, 2026 (America/Chicago), Unreal Engine 5.8.4, Win64
Development Editor, in Expanse Elimination. A real listen server and separate
remote client connected over loopback UDP port 7797.

## Result

The current matrix passed **319/319 checks**, with zero failures or coordinator
errors. All **19 remaining command names succeeded from both host and client**
with the required permissions enabled. This matrix uses `-game -NullRHI` for real
gameplay/network state. The rendered standalone suite also checks the owner HUD. Earlier rendered
MaxHealth and manual menu evidence is preserved under AelichorToolkitScope.

The Force Respawn button, `Aelichor.Respawn`, server operation, optional respawn
interface, and dedicated Lyra implementation have been removed. The game retains
its normal death and automatic respawn behavior.

## Coverage

| Area | Assertions |
| --- | --- |
| Help and menu | Exactly 19 commands, retired families absent, independent menu open/close. |
| Snapshots and targets | Owner RPC snapshots, requester default despite menu selection, permitted cross-player edits, no foreign bridges. |
| Player state | God-mode and damageable state, health Set/Add/Reset, loose tags on authority and observers. |
| Inventory | Grant three items, owner replication, partial/full removal, clear, full class paths. |
| Movement and lifecycle | Teleport to a real level player start, death replication and ordinary automatic respawn without a force-respawn command or adapter. |
| World controls | Immediate AI brain/service/path pause and state-preserving resume, tagged enemy death on both machines, time dilation and previous-speed restoration, near-zero and native pause. |
| Dedicated pause | Fixed GamePause route without generic provider console registration; host/client pause and resume in both pause modes; permission checks. |
| Removals | No RunDirector installed, no retired commands in help, removed-utility (including Respawn) and missing-provider raw RPCs rejected on host/client. |
| Permissions | Denied-by-default access, client flags cannot grant access, self-only access, cross-target/global denial, forged RPCs, independent permissions, live revocation. |

The opt-in fixture starts Lyra's ordinary playing phase and tags a real bot.
It installs no run director or custom provider and saves no map or settings. Enemy actor tags
are authority-local; tests follow replicated PlayerState identity and death state
on the client.

## Evidence and reproduction

Evidence: `Saved/Automation/AelichorAIPause/2026-11-19/Multiplayer/` contains
`summary.json`, `transcript.jsonl`, `Server.log`, and `Client.log`.

Build `LyraEditor Win64 Development`, then run from the project root:

```powershell
python Source/LyraGame/Tests/Multiplayer/run_multiplayer.py --all --output Saved/Automation/Toolkit-NewRun
```

Use a fresh output directory. The runner discovers the parent `.uproject`;
`--project` and `--engine` override paths. Omit `--all` for a short smoke test.
Only its own processes are launched/closed; failed checks produce a nonzero exit.

The development test subsystem requires explicit harness/report CLI flags and
is inactive in Shipping. Cheats use the normal console/menu and authoritative
bridge; file IPC coordinates testing only. Dedicated servers, WAN latency/loss,
and Shipping packaging were not tested.

The additional rendered movement/firing test is documented in
[AI Pause Verification](/docs/aelichor-cheat-toolkit/verification/ai-pause). It verifies active path
requests, real weapon ammunition, tick-enable callback resistance, repeated
pause/resume, independently owned pauses, and toolkit-disable cleanup without
a project provider.
