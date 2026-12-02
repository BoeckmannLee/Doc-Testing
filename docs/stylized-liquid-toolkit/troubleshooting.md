---
sidebar_label: "Troubleshooting"
---

# Troubleshooting

[Manual index](overview.md) · [Known limitations](known-limitations.md)

| Symptom | Check and resolve |
| --- | --- |
| Plugin/content missing | Verify descriptor nesting, enable the core plugin, restart, and enable Show Plugin Content. Use release mount `/StylizedLiquidToolkit`. |
| Missing/rebuild modules prompt | Open with UE 5.8 and build the project's Editor target with a supported Unreal C++ toolchain. The source ZIP does not include precompiled DLLs. |
| Example project cannot find core | Install the matching core at `StylizedLiquidExamples/Plugins/StylizedLiquidToolkit`; the example ZIP intentionally omits it. |
| BP_Flask has no geometry | Create a child, set VisualTable and a nonempty valid FlaskRowName in Class Defaults, compile, then place it. The base has no selected row. |
| Wrong height, cap outside walls, seam | Confirm body-local MinZ/MaxZ, matched cap, XYScale curve row, center, slot index, and scale. Test upright without waves before adding overlap/slosh. |
| Curve warning for XYScale | Assign a Curve Table with an exact XYScale row. Missing profiles cannot be repaired with a material scalar. |
| Top disappears near full | Inspect SurfaceHideAtOrAboveFill, normally 0.98. Test at 0.75 before changing the threshold. |
| Surface FillAmount write has no effect | Standard surface has no such parameter. Drive the flask value/transform presentation. |
| Widget text updates but liquid does not | Confirm LiquidImage is an Image with Is Variable enabled, the brush contains a UI-domain material, and GetOrCreateLiquidMaterial returns its active MID. Check exact shader parameter names. |
| Widget fill is zero | Supply positive Maximum, confirm a readable provider sample, and check HasValidValue. Values are normalized 0..1. |
| Unexpected refill/full on initial binding | ResetTransitionHistory before the first sample; replace/rebind sources after possession changes. Do not reset history on every normal update. |
| Widget stops observing provider | SetManualValues switches to Manual and disconnects the provider. Reinstall with SetValueSource; use GetValueSource if it was duplicated. |
| Values change without gameplay | Disable Run Automatic Test and call StopAutomaticTest. Demo scripts intentionally drive sample sequences. |
| Changing a material instance has no effect | Verify the profile/Image uses that instance and that you are editing the active graph/parameter. Runtime-owned parameters are overwritten by subsequent updates. |
| Body damage control ignored | Body uses DisruptionStrength; UI/surface use DamageStrength. Check the native mapping limitation and the exact DiscruptionResponseScale spelling. |
| Foam refuses to turn off | Use the material's actual intensity/width controls. FoamCoverage is a threshold, not a universal multiplier; FoamIntensity is not exposed. |
| Feedback timing wrong after pause | Check the UI real-time versus graph game-time distinction, or world event-age conversion. All writers and Time nodes must use compatible clocks. |
| Slosh stays upright | Add/enable the slosh component, keep the final ApplyLiquidPlanePresentation handoff, and use compatible standard/current graphs with active plane/surface controls. |
| Slosh spikes after teleport | Call ResetPhysicalSlosh after the teleport. Check scale, bounds, and competing transform writers. |
| Prebuilt translucent flask fails tilted clipping | Those snapshots omit plane/slosh controls. Use upright or generate and qualify updated graphs. |
| GAS provider absent/stale | Enable companion + GameplayAbilities, rebuild/restart, select valid attributes, and rebind after ASC/possession replacement. |
| Multiplayer client mutation does nothing | Expected: route validated gameplay to server authority, then call the replication component's Authority APIs. Enable actor replication before spawning. |
| Late join shows wrong effects | Check GameState synchronized clock, matching thresholds, and latest sequence. Expired effects should not replay; snapshots may coalesce intermediate events. |
| Niagara works in editor but is missing in a build | Rebuild with the current core plugin. Its editor cook callback includes NS_LiquidBubbles and M_LiquidBubble without Cook All. The companion DefaultGame.ini also includes both FX directories; older executables must be recooked. Track custom runtime-only system references explicitly. |
| Niagara emits no bubbles | Select Niagara mode, use a visible nonempty flask, set SpawnRate above zero, and assign a matching baked BubbleVolume. Check the profile's mesh, liquid section, and heights. The shipped baker scans only core/demo plugin tables. |
| Material and Niagara bubbles appear together | Route mode changes through LiquidBubbles.SetBubbleMode and remove independently enabled emitters. The component suppresses both ambient and recovery shader layers in Niagara mode. |
| Bubbles rise above the rendered liquid | Use the current core component and particle material, refresh after replacing MIDs, and confirm profile heights/volume match the mesh. The component reads the active body MID plane or legacy shader fill; a custom system/material must implement the clipping contract. Merely exposing plane parameter names does not implement clipping. |
| Material bubbles look faint | Use Material mode; tune BubbleColor, BubbleBrightnessBoost, BubbleThreshold, BubblePatternSoftness, and SetMaterialBubbleOpacity. Keep liquid body/surface opacity unchanged. See the comparison recipe. |
| Material opacity changes are lost after switching modes | Use SetMaterialBubbleOpacity for the saved ambient strength and RefreshBubbles after replacing active visual MIDs. |
| Slosh station missing or bottles stop moving in Shipping | Use a Development build for the demonstration. The helper station/containers and motion intentionally omit Shipping behavior; integrate core slosh with your own runtime motion. |
| Attached health flask stays full | Avoid the legacy helper's additive SetValues path; compute Health/MaxHealth and explicitly call SetFlaskFillPercent. |

When reporting an issue, include engine/plugin version, the material/profile asset path, selected row, current/maximum values, local versus replicated mode, and relevant Output Log messages. A minimal project reproducing the problem is more useful than changing several shader families at once. Product links are on the [manual index](overview.md).
