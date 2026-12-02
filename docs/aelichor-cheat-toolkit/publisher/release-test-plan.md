---
sidebar_label: "Release test plan"
---

# Release Test Plan

:::note Publisher reference

This is the release packaging and validation workflow. To install the toolkit in your project, follow the [quick start](/docs/aelichor-cheat-toolkit/quick-start). Seller tooling and release-test harnesses are not part of the customer plugin.

:::

Record the engine version, platform, configuration, commit, package hash, tester, and result for every row.

## Static validation

- [ ] `python Fab/AelichorDeveloperCheatToolkit/Build/ValidatePlugin.py Plugins/AelichorCheatToolkit` passes in the seller source checkout.
- [ ] Descriptor is stable, Installed, non-beta, and disabled by default.
- [ ] Descriptor sets `CanContainContent` to `false`, and no `Content` directory or runtime content assets are present.
- [ ] Every entry in `Modules` has `"PlatformAllowList": ["Win64"]`, matching `SupportedTargetPlatforms` and the advertised platform.
- [ ] No AelichorGame, LyraGame, SPGx, or SPx source dependency exists inside the plugin.
- [ ] No seller/build Python script exists inside the customer plugin.
- [ ] Documentation, changelog, notices, and 128 x 128 icon are present.
- [ ] Remote-client access is disabled in plugin defaults.
- [ ] No Saved, Intermediate, Binaries, DerivedDataCache, or unrelated artifacts exist in the source package.

## Build matrix

For every advertised engine/platform pair:

- [ ] Development Editor compiles.
- [ ] Development game compiles.
- [ ] Shipping game compiles.
- [ ] `RunUAT BuildPlugin -Rocket` succeeds.
- [ ] Final ZIP installs into a new blank project.
- [ ] Manifest SHA-256 matches the uploaded archive.

## Editor and standalone

- [ ] Plugin appears under Tools and can be enabled/disabled.
- [ ] Project Settings page is readable and searchable.
- [ ] K opens and closes the menu.
- [ ] Escape closes the menu.
- [ ] Blueprint library opens, closes, toggles, and queries the menu.
- [ ] Cursor, movement, and look state restore after closing.
- [ ] Held movement and automatic fire stop when opening the toolkit.
- [ ] Movement, look, jump, crouch, reload, and fire inputs cannot reach gameplay while open; text fields and menu buttons still work.
- [ ] Repeated open/close preserves independent input locks and ability-input tag counts.
- [ ] The input lock remains active after respawn or another UI changes the input mode.
- [ ] Disabling the toolkit while open releases the owned input state.
- [ ] Pause hotkey pauses and resumes in both pause modes.
- [ ] Disabling the pause hotkey leaves the menu action available.
- [ ] Empty Attributes and Inventory states do not warn or crash.
- [ ] Time dilation restores a pre-existing non-1.0 value when configured.
- [ ] PIE stop restores any pause state owned by the plugin.

## Gameplay Ability System

- [ ] Project without an ASC displays no attributes and remains functional.
- [ ] Project with PlayerState-owned ASC discovers attributes.
- [ ] Project with pawn-owned ASC discovers attributes.
- [ ] Set, add, and reset base values work on the authority.
- [ ] Clamp settings are respected.
- [ ] God mode applies the configured immunity tag and damageable state correctly.
- [ ] Configured tags work and replicate as expected.

## Providers

- [ ] Reflection provider exposes bool, integer, float, string, name, vector, enum, and read-only fields.
- [ ] Nested property paths resolve.
- [ ] No-argument actions execute.
- [ ] FVector actions receive the traced location.
- [ ] Blueprint registration and unregistration work.
- [ ] Duplicate/invalid providers do not crash the registry.
- [ ] Provider errors are reported through the command result and Output Log.
- [ ] Project provider integrations respect server permissions.
- [ ] Menu contains only Attributes, Inventory, and Utilities.
- [ ] Run commands, refill, cooldown reset, pickup cleanup, forced respawn, and generic provider console commands are unregistered.
- [ ] Moving and firing AI stop immediately, including behavior-tree services.
- [ ] Resume retains the same path request and restores tick settings.
- [ ] Repeated pause/resume and task tick-enable callbacks do not break the pause.
- [ ] Independent pauses remain owned by their original system; toolkit disable restores owned state.
- [ ] Normal project death/automatic respawn works without a force-respawn handler.
- [ ] Dedicated ToggleGamePause works without generic provider console commands.
- [ ] Removed utilities reject raw bridge RPC requests.

## Inventory adapter sample

- [ ] Inventory snapshot populates.
- [ ] Catalog grants use approved identifiers.
- [ ] Grant quantity clamps.
- [ ] Remove-one and remove-stack semantics match the adapter.
- [ ] Clear uses project-safe removal/equipment cleanup.
- [ ] Invalid identifiers are rejected without arbitrary loading.

## Multiplayer

### Default permissions

- [ ] Listen-server host receives a bridge and can use cheats.
- [ ] Remote client receives no bridge when remote access is disabled.
- [ ] Dedicated server creates no bridges when remote access is disabled.

### Remote self-only

- [ ] Remote client can target itself after access is enabled.
- [ ] Remote client cannot target another player.
- [ ] Remote client cannot execute global provider/utilities.

### Trusted global permissions

- [ ] Explicitly permitted remote client can execute global actions.
- [ ] Pause and resume work from a client in Time Dilation mode.
- [ ] Command logs identify requester, target, operation, result, and message.
- [ ] Disconnect/reconnect removes stale bridges and creates a new owner bridge.

## Shipping

- [ ] Menu hotkey does nothing.
- [ ] Pause hotkey does nothing.
- [ ] No cheat bridge actors spawn.
- [ ] No provider or local cheat subsystem performs mutations.
- [ ] Packaged game contains no customer documentation that exposes private project information.

## Regression

- [ ] No host GameMode, controller, PlayerState, pawn, HUD, or UI subclass is required.
- [ ] Plugin disable/restart returns the project to its original behavior.
- [ ] Existing project config can override plugin defaults without editing plugin files.
