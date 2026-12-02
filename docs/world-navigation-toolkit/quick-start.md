---
title: Quick start
description: Install World Navigation Toolkit and run the included navigation showcase.
---

# Quick start

Use the included navigation lab to confirm installation before adapting the toolkit to your game. This guide targets **World Navigation Toolkit 1.0.0**, tested with **UE 5.8.4 on Windows x64**.

## 1. Install the plugin

For an engine installation, install the matching plugin through Fab / the Epic Games Launcher, then enable **World Navigation Toolkit** in **Edit > Plugins** and restart Unreal.

For a source/project installation, close the editor and extract the plugin so the descriptor is at:

```text
YourProject/Plugins/WorldNavigationToolkit/WorldNavigationToolkit.uplugin
```

Regenerate project files where appropriate, build your project's Editor target with a compatible Unreal C++ toolchain, enable the plugin, and restart. The tested toolchain was Visual Studio 2022 / MSVC 14.44 with Windows SDK 10.0.22621.0.

The descriptor enables its required engine plugins. See [project setup](project-setup.md) for the full dependency list.

## 2. Configure Common UI and Enhanced Input

Merge these settings into your project's configuration. Preserve compatible custom subclasses already used by your game.

**`Config/DefaultEngine.ini`**

```ini
[/Script/Engine.Engine]
GameViewportClientClassName=/Script/CommonUI.CommonGameViewportClient
```

**`Config/DefaultInput.ini`**

```ini
[/Script/Engine.InputSettings]
DefaultPlayerInputClass=/Script/EnhancedInput.EnhancedPlayerInput
DefaultInputComponentClass=/Script/EnhancedInput.EnhancedInputComponent
```

Restart the editor after changing these classes.

## 3. Open the included level

1. Enable **Show Plugin Content** in Content Browser settings.
2. Open `/WorldNavigationToolkit/Maps/L_NavigationShowcase`.
3. Press **Play**. The level selects `GM_Demo`, `PC_Demo`, `HUD_Demo`, and its plugin-owned third-person character.
4. Move with `WASD`, look with the mouse, and jump with `Space`.
5. Press `M` or `Tab` to open the fullscreen map; use the mouse wheel to zoom.
6. Press `Q` or middle mouse for a normal ping, or `E` for a danger ping. Aim at geometry that blocks the Visibility trace.

You should see the minimap, compass, player marker, and station markers. Fullscreen left/right click places normal/danger pings. Press `F` to toggle exploration fog, `1`–`4` to visit stations, and `Home` to return to the hub.

## 4. Check a second player

Set the editor's Play options to **2 players** and **Play as Listen Server**. Use separate player worlds. Move a player and place both ping types: the other player should see the movement, remote-player markers, and expiring pings. Exploration remains local to each player.

See [showcase and demo](showcase.md) for controls and the separate packaged application, or [multiplayer](multiplayer.md) for integration details.

## 5. Bring it into your game

Start with [maps and captures](maps-and-captures.md). Add the generic `AC_MapSystem` to your PlayerController, create the minimap in your local HUD, and connect your input to `ToggleFullscreenMap`. Add markers and proxy geometry to your own level.

Before distributing a build, follow [packaging](packaging.md). If the included level does not work, use [troubleshooting](troubleshooting.md) to isolate installation and configuration issues first.
