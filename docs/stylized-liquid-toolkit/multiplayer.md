---
sidebar_label: "Multiplayer"
---

# Optional multiplayer support

[Manual index](overview.md) · [Quick start](quick-start.md) · [Known limitations](known-limitations.md)

## Quick start

1. Use a child of `/StylizedLiquidToolkit/Blueprint/BP_Flask` and enable actor **Replicates** in its defaults. Do this before spawning; enabling only on a server instance cannot make independently spawned client actors equivalent.
2. Add **Stylized Liquid Replication Component**. Leave Enable Replicated Liquid on. Configure the same defaults on every peer. The component also calls SetReplicates on authority at BeginPlay as a safeguard.
3. From authoritative gameplay call `AuthoritySetLiquidFill`, `AuthorityApplyLiquidDamage`, or `AuthorityApplyLiquidRecovery` on that component.
4. Clients reconstruct the transition automatically. No client RPC, Timeline wiring, replicated widget or replicated MID is needed.


## Architecture and compatibility

`AFlaskActorBase` still owns values and presentation handoff. `BP_Flask.UpdateLiquidVisuals` still owns DisplayedFill, body FillAmount, surface Z, profile scale and visibility. Its material, mesh, glass, foam, wave, noise and bubble assets are unchanged. The native presentation handoff calls these existing Blueprint functions; it resolves their legacy Blueprint properties by name, with typed reflection rather than copying geometry code into the network component.

The component is optional. Without it (or with Enable Replicated Liquid disabled before play), the existing local SetFlaskValue, SetFlaskFillPercent, damage, restore, reset, Timeline and test controls remain available. An existing SetFlaskValue bug that applied recovery twice and used a negative damage amount was corrected. With replication enabled, native mutations route to the authority-only component; calls on clients do nothing. BP_Flask guards its local transition entry, event paths, full-state callback and Timeline outputs. Local and network drivers cannot compete. Dynamic runtime mode switching is deliberately unsupported; configure mode before play.

The stock adapter requires AFlaskActorBase and BP_Flask's existing `FindAndSetVisuals`, `UpdateLiquidVisuals(NewDisplayedFill)`, `BodyMID`, `SurfaceMID`, `DisplayedFill` and `FillTimeline` contract. A custom presentation implementation must provide an equivalent handoff; adding this component to an arbitrary actor does not invent meshes or materials.

## State and APIs

One RepNotify snapshot contains StartFill, TargetFill, TransitionDuration, ServerStartTimeSeconds, SignedFillDelta, EffectStrength, EventType and a uint32 EventSequence. Every accepted event increments the sequence, including identical repeated events. The sequence wraps after 2^32 events; clients use equality, not ordering. No MID, surface transform, Timeline alpha, shader parameter or per-frame fill is replicated.

Two timestamps extend the basic state: ServerEventTimeSeconds describes the current fill-effect envelope, and ServerFullPulseTimeSeconds describes a flare independently. Triggering a flare leaves an in-flight fill trajectory and its effect age intact. A full crossing schedules its pulse at the analytically reconstructed threshold crossing (smoothstep inverse found by bounded bisection). Reset does not create a flare unless requested. Initial full state never schedules a pulse.

Two baseline bits preserve the hysteresis history at StartFill. These are not separately replicated live LowWarning/FullStrength parameters. A value in a dead band alone cannot reveal which side it entered from; the history bits let late joiners recover the same state. Low enters at/below LowWarningEnterPercent and exits above LowWarningExitPercent. Full uses the existing Blueprint FullStrengthEnterPercent and FullStrengthExitPercent. Persistent states are derived locally from the snapshot and current displayed fill. The existing local Blueprint full-state graph is unchanged, including its pre-existing exit-comparison behavior; replicated mode uses the documented hysteresis rules.

| API | Behavior |
| --- | --- |
| AuthoritySetLiquidFill(Target, Duration, PlayEffects) | Clamp target to 0..1; duration to 0..60 seconds; optional signed effect |
| AuthorityApplyLiquidDamage(Amount, Duration) | Subtract normalized 0..1 amount from current evaluated fill |
| AuthorityApplyLiquidRecovery(Amount, Duration) | Add normalized 0..1 amount to current evaluated fill |
| AuthorityResetLiquid(Fill, Animate, PlayFullFlare) | Silent reset, instant or 0.35-second transition; optional flare |
| AuthorityTriggerFullFlare() | New flare sequence without changing the fill trajectory |
| GetCurrentLiquidFill() | Evaluated authority fill, or synchronized estimate on clients |
| GetLiquidState / GetEventSequence | Read-only snapshot/debug access |
| HasSynchronizedClock | Whether the component has an authority clock or first GameState sample |

All mutation APIs have BlueprintAuthorityOnly and explicit runtime authority checks. NaN/infinite inputs are rejected; normalized amounts and durations are clamped. A client never supplies StartFill. A new fill transition always starts at the previous transition's current server-time smoothstep value, including resets and instant changes. Signed delta selects damage versus recovery; the opposite MID strength is explicitly cleared. Effects are written once per received sequence; persistent fill and threshold parameters update through the existing presentation path.

## Time, late join and relevancy

Alpha is clamp((ServerNow - StartTime) / Duration, 0, 1); smoothstep is Alpha^2 * (3 - 2*Alpha). Zero duration immediately selects TargetFill. OnRep applies the current point immediately, then enables component tick only while incomplete. The final tick applies the exact target and stops. Listen servers explicitly execute the same handoff after mutation because authority does not receive its own RepNotify.

Clients use AGameStateBase::GetServerWorldTimeSeconds. If GameState is unavailable, the helper returns provisional local world time but HasSynchronizedClock remains false. Presentation waits on a 50 ms startup retry timer until the first replicated GameState time sample and BeginPlay are available; that timer then stops. UE 5.8 exposes no public first-sample flag, so this check reads the reflected `ReplicatedWorldTimeSecondsDouble` property. Engines or GameStates replacing that contract must adapt the readiness check. This is Unreal's estimated synchronization, not a claim of exact clocks.

Both shipped world materials were inspected: all Time nodes use Ignore Pause=false and no period. Event handoff writes local World.TimeSeconds minus server event age into FillChangeTime. It never writes an absolute server timestamp into a local material. FullStrengthPulseTime gets the corresponding converted pulse time. The existing material envelopes naturally show only the remaining lifetime; expired flashes/plumes are not restarted. The initial pulse sentinel is far in the past. RepNotify reconstructs the latest durable state when joining or regaining relevancy, including during a transition.

Clock debugging: compare World.TimeSeconds - MID.FillChangeTime against state event age, and check HasSynchronizedClock. Do not change one material to Ignore Pause=true without adapting all of its event clocks. Custom Time periods, per-client pause/time dilation, clock discontinuities and application-time UI shaders require matching clock conversion. The UI event writer currently uses real time while shipped UI Time nodes use game time; see Known limitations before sharing timestamps between presentation systems.

## Dormancy and authority

Manage Owner Dormancy defaults to false. Each state change flushes dormancy before mutation and forces a network update. With management enabled the component wakes the whole actor, then requests DORM_DormantAll after completion plus a grace interval (minimum 0.1 second, default 0.25). Unreal actor channels finish pending state/acknowledgments before dormancy completes. The dedicated server uses a timer for this, never a presentation tick. A new event cancels/replaces the timer.

Only opt in when this component is allowed to manage the entire actor's dormancy. Actors with other frequently replicated state should normally leave it off. Multiple dormancy managers on one actor are unsupported. Normal actor relevancy applies; the demo's NetUpdateFrequency is 5 Hz, with ForceNetUpdate on events. Higher update rates do not improve local interpolation.

Gameplay remains responsible for permission, ownership, range, cooldown, resource and anti-cheat validation. There are no public server RPCs accepting arbitrary liquid values. Route any game-specific client interaction through an owned PlayerController/helper and validate its target and request on the server before calling these APIs. Do not turn these authority functions into unchecked RPCs. The example intentionally runs controls on the server.

## Dedicated server

The component maintains and replicates state without presentation ticks or rendering asset references. Native/Blueprint presentation gates skip MID creation, material writes, geometry/profile updates and local Timeline execution on NM_DedicatedServer. HUD creation is local-controller-only and the widget's MID factory is also guarded. The existing Blueprint class still contains its serialized mesh/material references; the current editor-server smoke test is not evidence of a stripped server cook free of all rendering content. Use an asset-free authority actor/custom presentation proxy if your server packaging must omit those content packages entirely.

## Owner-only HUD and optional GAS

Widgets are never replicated. The included UReplicatedLiquidResourceComponent puts Current/Maximum in one replicated struct with COND_OwnerOnly and a revision. Place it on an owned replicated PlayerController/Pawn/PlayerState; gameplay calls AuthoritySetValues. Its first-sample revision prevents clients from presenting defaults as real server data. OnRep broadcasts OnValuesChanged. UReplicatedLiquidValueSource binds that delegate and reads the pair on activation, with no frame polling. Bind it with `Widget.SetValueSource(NewObject<UReplicatedLiquidValueSource>(Widget), ResourceComponent)` on the owning local client. It also accepts the owning actor as context. Call SetValueSource again on source replacement/possession changes so subscriptions and initial-history suppression reset.

The multiplayer demo controller constructs this resource and creates W_LiquidHealthBar only on its owning local player. The server changes values every two seconds; the local provider drives the existing widget presentation. Only the owning connection receives these source values. Other players see the shared world containers independently. This example does not add replication to arbitrary external resource systems.

For GAS, enable the separate StylizedLiquidToolkitGAS adapter and bind ULiquidGASAttributeSource on the local owning widget. Your ASC/AttributeSet must replicate correctly, including the attribute RepNotify handlers expected by GAS. The adapter observes already-replicated client attributes; it does not authorize resource changes. The core Build.cs remains free of GameplayAbilities and requires no new networking module: Engine already supplies ActorComponent replication, GameState, timers and lifetime replication macros. The new demo uses UMG directly and declares that dependency.

## Validation and limitations

The transition is presentation-driving state, not physical fluid simulation. Foam drift, idle bubbles, wave phase, noise, glass reflections and minor highlights remain local and need not match pixel for pixel. Physical tilt/slosh is cosmetic and local; the optional slosh component is configured separately. Threshold defaults must agree across peers.

This is a latest-state snapshot, not a reliable event queue. Events occurring between replication opportunities may coalesce; EventSequence distinguishes identical snapshots that are delivered but does not guarantee every intermediate flash. Gameplay damage must live in your authoritative resource system. Under packet loss a corrected snapshot may visibly adjust fill; reconstructing the authoritative current value takes priority over preserving an obsolete local trajectory.

The component does not tick when idle. The demo's development-only readout timer is intentionally separate from the production component and is omitted in Shipping. Use the troubleshooting and limitations guides when qualifying a custom integration.

## Testing latency and packet loss

In PIE use Play As Listen Server with 2, then 4 players; test Play As Client with a dedicated server and 2 clients. Turn off Run Under One Process for a realistic separate-clock check. Open the multiplayer map, observe the repeating sequence and vary join time. On server authority invoke the APIs during transitions. Move a player's viewer well outside NetCullDistanceSquared then return; check sequence/current fill catch up without replaying expired effects.

This implementation was also exercised with separate UnrealEditor game/server processes. Start a server with the multiplayer map and `-server -nullrhi -port=7779`, then clients with `127.0.0.1:7779 -game`. Add `-PktLag=150 -PktLoss=5` for emulation and verify the LogNet confirmation that both settings were applied. Test 2% as an additional QA setting. `-LiquidNetQA` enables development-only structured fill/material/HUD logging and invariant failures. Compare sequence changes, material ages, body fill/surface transform, idle tick=0, owner-only widget values and server absence of MIDs. Run editor automation `Automation RunTests StylizedLiquid.` for the pure math, mutation, local regression, material, provider and optional GAS tests. Headless NullRHI checks do not verify rendered foam/flash/plume appearance.
