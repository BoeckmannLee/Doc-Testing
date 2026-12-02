---
sidebar_label: "Packaging compatibility"
---

# Fab packaging verification

:::note Release verification record

This page preserves the release test results and their stated scope. Lyra-specific HUD changes, test fixtures, automation scripts, and evidence paths refer to the publisher's test project; they are not included in the code-only plugin. See [packaging compatibility](/docs/aelichor-cheat-toolkit/verification/packaging) for engine-specific build coverage.

:::

BuildPlugin passed on 2026-11-22 for UE 5.7.4 and UE 5.8.4, Win64, in Development Editor, Development game, and Shipping game configurations. The code is the same in both branches.

The release process installs each engine-specific compiled archive in a clean verification project and exercises command coverage/parsing, menu input state, pause/time restoration, god mode, snapshot requests, and explicit reflection definitions. Detailed results accompany the release bundle.

Earlier Lyra-specific gameplay and multiplayer verification was performed on UE 5.8.4, as documented in the retained verification reports. Dedicated servers, WAN conditions, split-screen and Shipping runtime behavior are outside this packaging smoke pass. Shipping compilation is included.

Metadata-based reflection auto-discovery is editor-only. Packaged Development games use explicit ExposedProperties/ExposedActions. The Fab source archive omits generated Binaries/Intermediate; the companion BuildPlugin archive retains the engine-specific build products.
