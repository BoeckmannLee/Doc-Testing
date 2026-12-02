---
sidebar_label: "Physics-responsive slosh"
---

# Physics-Responsive Slosh

[Manual index](overview.md) · [Quick start](quick-start.md) · [Known limitations](known-limitations.md)

This optional cosmetic component approximates the free surface of liquid in a sealed container. It follows world up, lags rapid rotation, overshoots, settles, and adds restrained surface-wave energy. It is not full fluid simulation: there is no pouring, escaping fluid, volume solver, generated runtime surface, or inverted fluid topology.

## Enable the feature

Add `StylizedLiquidSloshComponent` to a child of the shipped `BP_Flask`. Its Enable Physical Tilt setting defaults to true. Existing containers without this component retain upright presentation. Use `SetPhysicalSloshEnabled` at runtime; disabling immediately restores the profile's authored upright pose and legacy overlap, clears wave energy, and disables component Tick. Enabling resets to the current gravity target and resumes Tick.


## Architecture and integration

Keep `GlassMesh`, masked `LiquidBodyMesh`, and separate `LiquidSurfaceMesh`. `DisplayedFill` remains the visible-fill authority; the existing Timeline or optional replicated-fill component performs interpolation. Slosh never interpolates fill and never writes damage/recovery strength or event timestamps.

`BP_Flask.UpdateLiquidVisuals` updates fill parameters, visibility, full-state evaluation, and the existing XY profile curve. Its final call is `AFlaskActorBase::ApplyLiquidPlanePresentation`. This calls the optional component, or applies an upright plane when it is absent. The old Blueprint location/scale setters and profile rotation setter have been removed. `ApplyPlane` is the sole final transform writer, including profile yaw and scale. It converts body-local position/orientation into the surface's actual parent/socket space, supporting sibling meshes and attached containers. Authored surface positive Z must face up; a profile yaw is supported, while an authored pitch/roll on the surface mesh is not a substitute for correctly oriented geometry.

For a custom actor, call `ConfigureLiquidPresentation(Body, Surface, BodyMID, SurfaceMID, DisplayedFill, MinZ, MaxZ, Center, Scale, AuthoredRotation, UprightOverlap)` after each fill/profile change and material replacement. Reuse your active MIDs. Neither Configure nor Tick creates MIDs. Configure caches mesh bounds when the mesh changes. Call ResetPhysicalSlosh on your reset path. The shipped actor reset stops its existing fill Timeline, resets fill-transition endpoints without emitting damage/recovery events, and clears slosh. Replicated reset sequences reset cosmetic slosh locally.

## Material contract

`M_Liquid_Body` retains its masked Surface domain, local-position source, fill/range/softness parameters, cylindrical bubble UVs, and existing effects. Added vectors are `LiquidPlaneNormalLocal=(0,0,1)` and `LiquidPlaneOriginLocal=(0,0,0)`. A compatibility scalar `UseLiquidPlane=0` keeps standalone materials on their legacy path until the presentation function enables the plane.

The enabled mask uses `dot(LocalPosition-Origin, normalize(Normal))/max(MaxZ-MinZ,0.001)`. Negative distance is visible; positive distance is hidden. Softness is guarded against zero. Empty fill is explicitly hidden. Full fill still clips at the usable maximum, rather than exposing the neck or cap. Surface color depth and bubble clearance use nonnegative negative-plane-distance; cylindrical bubble coordinates remain unchanged. Bubbles still travel in body-local vertical for this version; gravity-aligned bubble travel is a future extension.

`M_Liquid_Surface` adds `PhysicalSloshAmount=0`, `PhysicalSloshAmplitudeBoost=1`, `PhysicalSloshDirectionX=1`, `PhysicalSloshDirectionY=0`, `PhysicalSloshFrequency=2`, and `PhysicalSloshSpeed=0.8`. Energy is added before the existing reactive maximum. The directional wave is a restrained blend into Combined Wave. All contributions continue through the existing Wave Edge Lock and VertexNormalWS displacement. A zero-length direction falls back to (1,0).

The inspected shipped surface uses UV-based perimeter locking, not vertex-color locking. The new example surfaces map their perimeter to the outer UV ring to retain that mask. If you use a custom material with vertex-color edge locking, keep that shared mask downstream of the combined amplitude/wave path; do not route physical slosh around it. This change does not repaint or replace customer surface meshes.

## Profiles and limits

`FFlaskVisualDataRow` adds SurfaceCenterOffset and optional PhysicalSlosh settings. Existing usable MinZ/MaxZ, matched mesh, curve, rotation, and hide threshold remain authoritative. Enable Override Physical Slosh to supply per-profile tuning. Defaults remain unchanged in existing data rows. The demonstration table supplies conservative irregular/potion angle limits and a constant-section curve for the new test vessels.

Radius is a conservative maximum horizontal extent in body-local units. Zero uses cached absolute mesh extents multiplied by current profile scale, including mesh-origin offset. An explicit radius overrides that calculation. For each displayed fill, the solver takes the minimum of authored angle slope, vertical headroom divided by radius, and the optional fill-curve angle slope. Safety margin is removed from headroom. With fill-dependent limits enabled, empty and full allow zero slope. Both target and integrated slopes are clamped, and outward velocity is removed at a limit.

The component Settings struct exposes these defaults:

| Setting | Default |
|---|---:|
| MaxTiltDegrees | 25 |
| TiltFrequencyHz | 2 |
| TiltDampingRatio | 0.45 |
| MaximumSimulationSubstep | 0.008333333 s |
| SurfaceOverlapDistance | -0.02 body units |
| TiltSafetyMargin | 0.03 body units |
| RotationImpulseScale | 0.015 |
| PhysicalSloshDecay | 4 |
| PhysicalSloshMaxBoost | 0.060 |
| IncludeLinearAcceleration | false |
| LinearAccelerationInfluence | 0.25 |
| UseFillDependentTiltLimit | true |
| SurfaceRadius | 0: derive from bounds |
| MaxTiltByFillCurve | none |

Frequency controls response speed; damping below one creates overshoot. The optional curve multiplies maximum angle by a clamped 0..1 value. Negative overlap hides small seams but cannot correct an inaccurate cross-section.

## Motion, performance, and multiplayer

The solver uses two-dimensional slopes rather than Euler interpolation. World up is transformed into body-local space without scale. Tick runs post-physics and follows the owning actor. A simulating primitive in the body attachment chain supplies angular velocity in radians; otherwise shortest-arc quaternion differences supply it. Bounded angular acceleration excites material waves. The first motion sample after reset suppresses false acceleration. Optional bounded linear acceleration adjusts effective gravity and is disabled by default.

Finite-value guards cover fill, tuning, slopes, directions, and delta time. Spring frequency and step size are bounded; steps are further reduced for stability at high authored frequencies. A delta above 0.25 seconds resets the cosmetic state rather than trying to simulate an arbitrarily long hitch. Tick remains enabled while the feature is enabled so later external motion is detected. Bounds are cached; parameter names are static; vector and wave writes are tolerance-gated. No per-Tick MID creation, container searches, or persistent allocations are required. Fill/profile changes refresh references through the existing presentation path.

Dedicated servers skip this component's Tick and presentation. Slosh has no replicated properties or RPCs. The existing optional multiplayer component continues replicating authoritative fill/transition/event state; each client derives slosh from its local replicated actor transform. Small cosmetic differences between clients are expected. No new networking dependency was introduced.

## Limitations and troubleshooting

Uniform positive body-component scale is required for accurate normals. Zero, negative, and nonuniform body scale are unsupported. Keep surface geometry centered on its intended plane with positive local Z up. The math supports different attachment parents, but independently animated surface parents or other transform writers can still conflict.

The surface material adds a cap-fit deformation using PhysicalSloshCapFitX/Y/Z after the existing edge-locked wave offset. These world-space basis offsets lift the authored horizontal footprint onto the liquid plane, preventing the footprint contraction of a rigidly rotated cap. Flat matched caps fit straight-sided round, rectangular, and irregular polygon bodies. Upright and disabled tilt write zero deformation. Keep this material path when making custom surface materials; a transform alone cannot preserve an arbitrary polygon footprint under combined pitch and roll. The signed overlap is applied vertically to avoid shifting the rim sideways.

This remains a matched-footprint approximation for tapered or curved walls: the outline at the center fill height is not their exact tilted cross-section. Headroom bounds prevent vertical escape but do not prove wall containment. Extreme rotations are deliberately clamped; near-full and near-empty liquid may rotate with the container. There is no exact volume conservation. Qualify a conservative per-profile angle and safety margin by visual QA at all fills; do not advertise arbitrary orientation support.

If the body remains horizontal, check the active MID's UseLiquidPlane and matching vector parameters. If the top remains horizontal, confirm the final ApplyLiquidPlanePresentation call and remove other surface transform setters. If waves vanish at the rim, edge locking is working. If waves exceed the shell, lower the shared reactive maximum and profile tilt. If a surface disappears near full, inspect the pre-existing SurfaceHideAtOrAboveFill setting. If motion spikes after teleport, call ResetPhysicalSlosh immediately. If physics supplies no velocity, check the simulating primitive is in the body attachment chain. If custom profile geometry changes in place, reconfigure after replacing its mesh so bounds are refreshed.

## Public API

`SetPhysicalSloshEnabled(bool)`, `ResetPhysicalSlosh()`, `AddPhysicalSloshImpulse(float normalizedStrength)`, `RefreshLiquidPlane()`, `SetDisplayedFillForSlosh(float)`, and `ConfigureLiquidPresentation(...)` are Blueprint callable. Current slope, applied MIDs/components, and physical energy can be inspected. Use the shipped actor integration for automatic profile and MID handoff; manual fill calls alone do not discover arbitrary custom actor components.

The release passed the packaged core/example build and automation checks. Visual containment still requires qualification for each custom vessel and viewing condition.

## Bubbles and current demonstrations

Featured physical slosh flasks select Niagara on LiquidBubbles. Bubble containment reads the actual rendered body plane when supported and falls back to the legacy material's displayed fill or native slosh presentation as appropriate. Particle plane clipping does not add missing tilted-plane support to an older liquid shader; qualify the body/cap graphs separately. See [Niagara bubbles](niagara-bubbles.md) and [translucent compatibility](translucent-flasks.md).

The station's two ground-control rows are separated by 380 cm. Use PIE or a Development build to see its motion and controls: the demo station/containers are hidden in Shipping and the demo motion component does not tick there. The core runtime slosh component remains available for your own game integration.
