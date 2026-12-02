---
sidebar_label: "Changelog"
---

# Changelog

## Fab packaging verification - 2026-11-22

- Added required Blueprint property categories for standalone plugin builds.
- Added explicit runtime includes and initialized build macros before automation-test guards.
- Guarded editor-only property metadata and supplied runtime field-label fallbacks.
- Explicit reflection definitions remain available in non-editor Development games.
- Included Config in the distribution filter and retained disabled-by-default installation.
- Verified BuildPlugin for UE 5.7.4 and 5.8.4, Win64 Editor/Development/Shipping.

## Current menu input update

- Opening the toolkit always blocks local movement, look, and gameplay actions using UI-only input and a blocking controller input component.
- Flushes held hardware keys, stops movement/jump input, and releases/cancels abilities with held inputs so automatic fire stops.
- Uses the optional Gameplay.AbilityInputBlocked tag when registered; Lyra clears queued/held ability inputs immediately when this tag is added.
- Restores owned input state on close/disable and preserves independent move/look locks and ability-input tag counts.
- Maintains the lock through input-mode changes and ordinary pawn respawn.
- Removed the optional movement-only setting; the complete gameplay input lock is mandatory while the window is open.
- Ignores repeated menu-key down events so holding the toggle key does not repeatedly reopen/close the window.

## Current AI pause update

- PauseAI suspends brain/service ticking and pauses active path-following moves immediately.
- ResumeAI restores original tick settings and resumes only the move requests/logic paused by the toolkit.
- Task callbacks cannot re-enable brain ticking during the cheat pause.
- New AI is included while paused, and disabling the toolkit restores owned pause state.
- No project provider, Blueprint adapter, or behavior-tree asset change is required.

## Current scope update

- Removed the Run / Providers menu page and all built-in run/director commands,
  settings, resolver hooks, and sample Elimination director integration.
- Removed refill-vitals, cooldown-reset, and pickup-cleanup cheats, including
  console registration, server handlers, and their configuration properties.
- Moved the pause menu action to Utilities.
- Removed Force Respawn, its console command/server handler, and the dedicated respawn integration interface.
- Removed generic Provider.Set and Provider.Action console commands and their parsers.
- Retained the generic provider interfaces/public API and the dedicated ToggleGamePause command.
- Updated regression tests for the 19 remaining commands and raw-RPC rejection
  of removed operations.

## 1.0.0

Marketplace-ready release candidate.

### Added

- Native runtime cheat menu and configurable hotkeys.
- Server-authoritative owner-only command bridge.
- GAS attribute inspection and modification.
- Inventory and generic provider interfaces.
- Reflection provider component.
- Blueprint library for menu lifecycle and provider registration.
- Player, AI, enemy-tag, tag, teleport, and simulation utilities.
- Authoritative game-pause and network-friendly time-dilation pause modes.
- Secure marketplace defaults.
- Customer documentation, API reference, icon, listing draft, seller validation, packaging automation, and release test plan.

### Changed

- Product metadata is project-neutral and categorized as a Tools plugin.
- Plugin is no longer enabled by default when installed.
- Remote-client access is disabled by default.
- Project-specific actor-tag conventions moved out of the distributable plugin defaults.
- Runtime module dependencies were reduced and corrected for public-header use.
- Seller-only Python packaging tools live outside the customer plugin.
- The descriptor and empty Content mount follow Fab's code-plugin package structure without adding runtime assets.

### Security

- Shipping builds do not create cheat subsystems.
- Remote bridges are only created when remote-client access is enabled.
- World-wide remote commands require a separate permission.
