---
title: Project setup
description: Engine dependencies, project input classes, and the included Blueprint examples.
---

# Project setup

World Navigation Toolkit is a C++ code plugin with content. Blueprint users can configure the supplied components and UMG examples; source compilation requires a compatible C++ toolchain.

## Engine dependencies

The 1.0.0 descriptor declares these engine plugins:

| Plugin identifier | Purpose in the supplied package |
| --- | --- |
| `EnhancedInput` | Showcase input and mapping contexts |
| `CommonUI` | Map widgets and activatable fullscreen UI |
| `Niagara` | Ping effects |
| `ControlRig`, `ControlRigSpline`, `ACLPlugin`, `FullBodyIK`, `ModelViewViewModel` | Included template character, animation/rig, and showcase content dependencies |
| `AnimationData` | Included animation/rig content; enabled for Editor targets |

No Polyart or Synty pack is required. Follow the viewport and input-class configuration in the [quick start](quick-start.md#2-configure-common-ui-and-enhanced-input).

## Where to find the examples

Paths below are Unreal content paths under the plugin's `/WorldNavigationToolkit` mount.

| Asset or folder | Use |
| --- | --- |
| `Maps/L_NavigationShowcase` | Complete navigation lab |
| `Demo/PC_Demo`, `Demo/AC_Demo_MapSystem` | Showcase controller and map/HUD setup |
| `Demo/A_Demo_MiniMapCapture`, `Demo/A_Demo_FullscreenMapCapture` | Showcase capture settings |
| `Player/Component/AC_MapSystem` | Generic component defaults for your own controller |
| `Actors/A_MiniMapCapture`, `Actors/A_FullScreenMapCapture` | Generic capture examples |
| `UI/Examples/MapsSimple` | Simple minimap and fullscreen map widgets and artwork |
| `UI/Examples/CompassSimple` | Simple compass and marker widgets and artwork |
| `Demo/DA_DemoLandmarkIcon` | Saved icon-profile example |

The generic component references the included simple map widgets and generic captures. It supplies map behavior; create and place the minimap through your local HUD as described in [maps and captures](maps-and-captures.md).

## Configuration ownership

Capture-class overrides on a map component take precedence over the defaults in **Project Settings > Plugins > World Navigation Toolkit**. The native fallback capture classes can be spawned when no class is assigned, but configured example Blueprints are a better starting point for the supplied materials and geometry setup.

Keep your own project UI layout, input mappings, networking, and gameplay rules. The lab's GameMode and controller are examples to inspect. You can integrate components into your own classes.

## Lighting and rendering

The navigation lab is intended for dynamic lighting. The companion application was packaged with static lighting, motion blur, and automatic exposure disabled. Adjust lighting and exposure to your project.

The separate Windows demo requires DX12 / Shader Model 6 graphics. That is a requirement of its packaged renderer; see [support scope](known-limitations.md) before treating it as a minimum requirement for a game you build.
