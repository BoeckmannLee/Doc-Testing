---
title: Release verification
description: Recorded source-plugin and companion-application validation scope for version 1.0.0.
---

# Release verification

These are recorded checks from the **1.0.0 submission**, tested with **Unreal Engine 5.8.4 on Windows x64**. They describe the publisher's release validation; documentation-site builds do not rerun Unreal gameplay or compilation.

## Source plugin

| Check | Recorded result |
| --- | --- |
| Strict BuildPlugin | UnrealEditor Development, UnrealGame Development, UnrealGame Shipping passed |
| Strict build settings | PCH/shared PCH/unity disabled |
| Successful compiler output | Zero compiler warnings/errors |
| Asset load audit | 109 included asset packages loaded |
| Blueprint compilation | 18 Blueprints compiled |
| Dependency audit | No original `/Game` or `NavigationToolkit` game-module dependency; no Synty/Polyart dependency; no asset redirectors |
| Isolated solo gameplay | 25 checks passed |
| Multiplayer gameplay | 20 checks passed in two standalone UnrealEditor game processes, listen host/client on localhost |
| Cook | Windows cook of the showcase map and all included plugin assets succeeded |

Gameplay checks covered character/input, movement, jumping, looking, markers, fullscreen map, zoom, normal/danger pings, station travel, session cleanup, replicated player markers, matching ping positions/expiry, and server-controlled enemy patrol.

## Content and archive revisions

The latest submission marker identifies **archive revision 3**, containing **content revision 2**. The content rebuild included the generic `AC_MapSystem` and capture examples with references to the included simple widgets.

Archive revision 3 retained the passing build/gameplay/cook evidence after checking unchanged source/content hashes. The regenerated archive was CRC-tested, extracted, and compared file by file; the report records 187 verified extracted files. It did not introduce another product version.

## Separate companion application

The companion's release notes record a **Shipping** Windows package and **30 runtime checks**, including solo controls, maps, fog, host/client connection, remote markers, matching pings and expiration, patrol replication, HUD spacing, and connection errors. Packaged multiplayer used a listen host and one client on localhost. Startup, solo play, in-game menu, and hosting also received visual checks.

The configured four-player session was not a four-player scalability test. These records make no claim for remote Internet validation, other platforms, other engine versions, or a packaged dedicated server.

The original plugin validation summary is included in the [offline documentation ZIP](downloads.md). See [packaging](packaging.md) to verify your own game integration.
