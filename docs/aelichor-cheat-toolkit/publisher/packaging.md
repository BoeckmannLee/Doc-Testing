---
sidebar_label: "Publisher packaging guide"
---

# Publisher packaging guide

:::note Publisher reference

This is the release packaging and validation workflow. To install the toolkit in your project, follow the [quick start](/docs/aelichor-cheat-toolkit/quick-start). Seller tooling and release-test harnesses are not part of the customer plugin.

:::

This release has separate packages for Unreal Engine 5.7 and 5.8, verified with patch versions 5.7.4 and 5.8.4 on Windows 64-bit.

## Build

Run the installed engine AutomationTool for each branch:

```powershell
& "C:/Program Files/Epic Games/UE_5.8/Engine/Build/BatchFiles/RunUAT.bat" BuildPlugin -Plugin="<source>/AelichorCheatToolkit.uplugin" -Package="<empty-output>" -HostPlatforms=Win64 -TargetPlatforms=Win64 -Rocket
```

Repeat with the matching 5.7 engine installation. BuildPlugin compiles Development Editor, Development game and Shipping game. Use a fresh, dedicated output path: AutomationTool clears it.

## Archives

The Fab upload ZIP contains a single AelichorCheatToolkit folder with .uplugin, Source, Config, Resources, documentation and notices. The code-only plugin has no Content directory. Fab builds source code plugins for selected engine versions. The matching BuildPlugin ZIP retains generated build products for clean-project installation checks and local use.

Config must be included by FilterPlugin.ini. Preserve the source descriptor disabled-by-default setting and restrict release target platforms to those verified (Win64). Each entry in `Modules` must declare `"PlatformAllowList": ["Win64"]`; the top-level `SupportedTargetPlatforms` field does not replace this module setting. Do not distribute the Lyra test project, project-specific adapters, seller tooling, or original project build outputs.

See 14_PackagingVerification.md and the external release reports for exact checks and limits.

Epic guidance: https://dev.epicgames.com/documentation/en-us/fab/asset-file-format-and-structure-requirements-in-fab
