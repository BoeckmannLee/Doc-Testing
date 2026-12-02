---
title: Multiplayer
description: Understand replicated pings, remote-player markers, and local navigation state.
---

# Multiplayer

The toolkit supplies replicated ping behavior and remote-player marker examples. Your project supplies its networking, replicated pawns, movement, ownership, relevancy, and gameplay authority.

## What is local and what replicates

| Data or behavior | Responsibility |
| --- | --- |
| Capture actors, map widgets, compass layout | Created for the local player |
| Exploration textures and per-capture discovery | Local; team sharing and persistence require integration |
| Ping creation, replacement, and expiration | Server-owned through the replicated map component |
| Ping location, owner PlayerState, expiration time | Replicated by the ping actor |
| Map icon `IconTag` | Replicated by `UMapIconComponent` |
| Pawn movement | Your replicated pawn / movement implementation |
| Arbitrary icon brushes, tints, compass styles, and gameplay state | Initialize consistently or replicate through your own gameplay model |

Adding an icon component does not replicate its entire presentation profile. Use saved assets and deterministic setup on each peer, or replicate the project state from which the presentation is derived.

## Add remote-player markers

1. Use replicated pawns and enable the movement replication your game requires.
2. Add map icon and compass marker components to the pawn Blueprint or native class so they exist on every relevant peer.
3. Initialize the same artwork and style on each peer.
4. Preserve local-owner filtering: the local map already has its player arrow, while other players need ordinary markers.
5. Test possession, respawn, join, and cleanup in your own game.

The included `AWNTDemoCharacter` demonstrates replicated movement and local/remote marker setup. Quest/merchant/enemy examples demonstrate marker integration; they are not complete gameplay systems.

## Test in the editor

Set **2 players** and **Play as Listen Server**, using separate player worlds. Check:

1. Each player can move, look, and use their own maps.
2. Remote-player map/compass markers track the other pawn.
3. Normal and danger pings appear at matching positions on both peers.
4. Replacing a ping and waiting eight seconds behave consistently.
5. Station travel and enemy patrol follow the server's state.
6. Closing a session releases local UI and captures cleanly.

Repeat the relevant checks in a packaged build. The plugin's recorded release checks used two standalone UnrealEditor game processes on localhost; the companion application has separate packaged verification. See [release verification](release-verification.md).

## Companion application transport

The separate Windows application's frontend provides solo play, listen hosting, joining by address, and leaving a session. For two instances on one PC, host one and join **`127.0.0.1:7777`** from the other. LAN uses the host's local IPv4 address. Internet direct-IP play requires a reachable host and suitable forwarding for UDP `7777`.

The companion session is configured for four players; recorded packaged multiplayer validation used one host and one client on one PC. Matchmaking, Steam/EOS services, a NAT relay, an automatic LAN browser, and a packaged dedicated server are outside that distribution.
