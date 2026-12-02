---
title: Frequently asked questions
---

# Frequently asked questions

## Is this Blueprint-only?

It is a C++ plugin with Blueprint-exposed components and functions. You can configure navigation and adapt UMG examples in Blueprints. Compiling or changing the native source requires a compatible Unreal C++ toolchain.

## Can I use my own UI and icons?

Yes. Configure [icon profiles](markers-and-profiles.md), adapt the simple map/compass examples, or build widgets derived from the native classes. Preserve required bindings and local-player ownership.

## Does the generic component add a minimap automatically?

Create and add the minimap from your local HUD, then bind its capture actor. `UWNTShowcaseMapSystem` demonstrates the complete widget creation and placement path. See [maps and captures](maps-and-captures.md).

## Does multiplayer work?

Server-created replicated pings and remote-player marker examples are included. Your game provides replicated pawns, movement, networking, and authority rules. The separate companion application demonstrates listen hosting and joining by address.

## How many players were tested?

The companion session is configured for four players. Recorded packaged multiplayer validation used one host and one client on the same PC. This is neither a scalability benchmark nor a player cap for a game you build. See [release verification](release-verification.md).

## Can two demo instances run on one PC?

Yes. Host one and join `127.0.0.1:7777` from the other.

## Are Steam, EOS, matchmaking, or a NAT relay included?

The companion application uses LAN/direct IP. Those services, an automatic LAN browser, and a packaged dedicated server are outside the supplied demo.

## Which engine and platform were validated?

Unreal Engine **5.8.4 on Windows x64**. Other engine versions and platforms have not been validated by this release. The descriptor targets UE 5.8 and Win64.

## Is the host/join application source inside the plugin?

The source plugin contains the showcase level and navigation examples. The downloadable Windows application's frontend is in a separate host module and is outside the plugin archive.

## Are complete quest, merchant, and combat systems included?

The lab demonstrates markers for those systems. Your gameplay logic supplies confirmed states and interactions; the toolkit is not a complete quest, commerce, or combat framework.

## Is exploration shared or saved?

Exploration belongs to the local capture. Team discovery and save-game persistence require your own integration. See [fog and discovery](fog-and-discovery.md).

## Does proxy generation detect rooms in a level?

Supply room and corridor specifications in world coordinates. The generator builds geometry from those specifications; it does not infer arbitrary architecture. See [map proxies](map-proxies.md).

## Are the trailer's Polyart environment and Synty UI included?

They are promotional assets only. The included navigation lab uses simple artwork and runs without either pack. See [asset notices](asset-notices.md).
