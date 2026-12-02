---
sidebar_label: "Known limitations"
---

# Known limitations and compatibility notes

[Manual index](overview.md)

These notes describe the current 1.0.1 source/assets. Documentation work does not silently change material graphs or gameplay behavior.

| Area | Current behavior and practical guidance |
| --- | --- |
| Slosh geometry | Sealed-container cosmetic approximation. No pouring, inversion, runtime remeshing, exact volume conservation, or exact tilted cross-section for arbitrary tapered walls. Use matched meshes and conservative per-profile tilt. |
| Scale | Accurate slosh normals require uniform positive body scale. Zero, negative, and nonuniform body scales are unsupported. |
| Prebuilt translucent variants | Older graph snapshots omit standard body plane and surface physical-slosh controls. Use upright or generate/qualify current-master variants. |
| Damage names | Body uses `DisruptionStrength` and the literal typo `DiscruptionResponseScale`; UI/surface use `DamageStrength`. Native external-event handoff writes DamageStrength to both active MIDs, so body disruption needs explicit mapping in custom/native/network extensions. Do not assume that handoff animates every body-specific damage input. |
| UI extra writes | Native UI writes FillDelta/CurrentValue/MaximumValue for custom shader compatibility, but shipped masters expose none of these names. Value text and normalized fill still use the widget's cached values. |
| UI clock | The native widget event writer uses accurate process real time. Shipped UI Time nodes use game time, Ignore Pause=false. These origins/pause behaviors are not interchangeable; custom effects must align writer and graph clocks. Investigate this when envelopes appear shifted or pause-sensitive. |
| Legacy UI graph names | M_UI_Liquid_Master and the Breakdown copies expose DisruptionStrength and the related Disruption family where MI_UI_Liquid_Stat exposes DamageStrength and Damage controls. Prefer the recommended MI_UI_Liquid_Stat for the native widget, or deliberately adapt parameter-name mapping. |
| World clock | Standard world Time nodes use game time; the network handoff converts server effect age into a local world timestamp. Custom pause/time-dilation/period choices need matching conversion. |
| Legacy diegetic helper | DiegeticHealthFlaskComponent SetValues currently reaches an additive restore path rather than reliably setting partial absolute health. Bind your resource directly to a BP_Flask child with SetFlaskFillPercent instead. |
| Profiles | One XYScale curve row and a fixed center offset are implemented. Independent X/Y scale curves and profile morphing require a custom extension. |
| Surface fill | Standard world surface has no FillAmount parameter. The actor moves its mesh; direct scalar writes cannot position the cap. |
| Surface visibility | Profiles normally hide the cap at/above 0.98 fill. A missing top at full can be intentional. |
| Network events | Replication stores the latest transition snapshot, not a reliable queue of every cosmetic flash. Intermediate events may coalesce. Gameplay values belong in an authoritative system. |
| Dedicated servers | Native presentation work is skipped, but the shipped Blueprint still serializes visual references. A stripped rendering-content-free server cook requires a custom asset-free authority/proxy arrangement. |
| Bubble simulation | Cosmetic local Niagara state; not an authoritative fluid or replicated particle simulation. Dedicated servers do not create a Niagara component. Material mode provides a shader-only alternative. UMG liquid materials retain their own bubble controls. |
| Bubble geometry | Niagara requires a valid baked interior matching the profile. The supplied editor baker scans core/demo plugin tables only; custom project roots require an editor-workflow extension or a correctly matching transferred volume. |
| Custom bubble systems | Replacement systems/materials must honor the component's volume, scale, fill/plane, and clipping contract. A generic emitter does not automatically gain wall or surface containment. |
| Demo builds | Slosh helper motion and the slosh station are development conveniences omitted in Shipping. The core runtime features can be integrated into your own shipped game. |
| Platforms | Release validation covers UE 5.8 on Win64. Other engines/platforms require their own builds, shader compilation, and visual checks. |

Stored material defaults include nonzero effect strengths and long transitions used for authoring preview. They are recorded exactly in the reference; they are not recommended initial gameplay values. Many graph parameters are present in demonstration/breakdown copies even when a particular output branch does not visibly use them. Exposed-name presence is not a guarantee of identical behavior across different graphs.
