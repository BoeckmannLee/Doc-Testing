---
title: Packaging
description: Cook the showcase map, path-loaded input assets, icons, and materials for a game build.
---

# Packaging

Package and test the actual assets your game uses. An editor session can find assets that a cooked build has omitted.

## Include the showcase

If your game uses `L_NavigationShowcase`, add it to **Maps to Include in a Packaged Build**. The demonstration also loads some input contexts and icons by path. Add these under **Additional Asset Directories to Cook**:

```text
/WorldNavigationToolkit/Demo
/WorldNavigationToolkit/UI
/WorldNavigationToolkit/Materials
```

Equivalent entries in **`Config/DefaultGame.ini`**:

```ini
[/Script/UnrealEd.ProjectPackagingSettings]
+MapsToCook=(FilePath="/WorldNavigationToolkit/Maps/L_NavigationShowcase")
+DirectoriesToAlwaysCook=(Path="/WorldNavigationToolkit/Demo")
+DirectoriesToAlwaysCook=(Path="/WorldNavigationToolkit/UI")
+DirectoriesToAlwaysCook=(Path="/WorldNavigationToolkit/Materials")
```

Merge these with your existing packaging settings. Use this recipe when shipping the demonstration content.

## Include only your integration

For a game using selected toolkit assets, cook your own maps, configured classes, saved icon-profile assets, textures, materials, and input contexts. Ensure soft references and path-loaded assets are included through your project's cooking rules. You do not need to cook the whole lab to use navigation in another level.

Save custom profile assets before cooking. The subsystem discovers on-disk profile assets; do not rely on an unsaved editor object or a duplicate tag to select artwork.

## Verify the game build

Check movement/input, minimap geometry, markers, compass, fullscreen opening/closing, zoom, normal/danger pings, fog, and UI cleanup. For multiplayer, run a host and client and check matching ping positions, expiration, and remote-player movement/markers.

The release's source plugin passed strict Editor Development, Game Development, and Game Shipping compilation plus a Windows cook. Those checks do not replace packaging your own game. See [recorded release verification](release-verification.md) and [support scope](known-limitations.md).
