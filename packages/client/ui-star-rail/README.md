# @deepseek-ai/dsh-client-ui-star-rail

English | [中文](README.zh.md)

This package skins the Web client as an Astral Express console. It occupies `sidebar.brand.mark`, `sidebar.brand.name`, and `conversation.hero.brand.mark` with an original geometric mark and the 星穹列车 wordmark, stacks a navy-glass `--dsw-alias-*` token layer through `theme.overrideTokens`, injects a character-splash wallpaper and atmosphere sheet, and sets the browser tab title for the plugin lifetime.

The three occupants install as one declaration-aware registration set through nested `slots.inject()` calls. The package therefore works whether its row activates before or after the sidebar and conversation declarers, withdraws all occupants when either declaration collapses, and leaves no partial brand mix during HMR. The chosen splash id is stored in `localStorage`. The node half is an empty Loader seat.

The mark is original geometry. Character splash art is hotlinked from the Honkai: Star Rail Fandom wiki CDN and belongs to HoYoverse.

## Model Experience

None, as the package contributes browser presentation only; nothing here reaches a model request.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

- **The package supplies one occupant set** — restoring the official DeepSeek brand means disabling this row and enabling `ui-brand-official` again.
- **The first paint before the client plugin tree activates still uses the built-in title** — `DSH_CLIENT_TITLE` is a build-time value; this package retitles after apply.
- **Splash art depends on the wiki CDN** — if the CDN is unreachable the layer keeps the navy field. Click the nameplate to cycle Kafka, Firefly, Acheron, Black Swan, and Silver Wolf.
