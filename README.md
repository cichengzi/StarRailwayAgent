# 星穹列车 · Star Rail Agent

English | [中文](README.zh.md)

This repository is [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) source with a Honkai: Star Rail skin at the plugin layer.

The wordmark and Trailblaze tone are original. Character splash art is hotlinked from the Fandom wiki (Kafka by default) and belongs to HoYoverse; it is a local skin background only.

The underlying harness (`dsh`) is an open-source agent harness developed by [DeepSeek AI](https://deepseek.com). It uses an architecture where **everything is a plugin**, and is powered by [Cordis](https://github.com/cordiverse/cordis), whose design is described in [_A Programming Paradigm for Spatiotemporal Composability_](https://github.com/cordiverse/paper).

## Star Rail skin

- **Web skin** [`packages/client/ui-star-rail`](packages/client/ui-star-rail/README.md): 星穹列车 wordmark, four-pointed star mark, navy-glass tokens, character splash wallpaper, and the tab title 「星穹列车 · Star Rail Agent」. Click the lower-right nameplate to cycle Firefly, Acheron, Black Swan, and Silver Wolf.
- **Default persona**: the standard agent preset addresses the user as 开拓者, with a restrained journey-flavored tone that never replaces engineering discipline.
- **Official brand off**: `ui-brand-official` stays in the composition with `disabled: true` so it does not compete for the same `single` brand slots.

## Developer preview

DeepSeek Harness is currently in _developer preview_ and is iterating rapidly. **THERE WILL BE COMPATIBILITY-BREAKING CHANGES.**

## Run

### Run from `npm`

This skin is not on npm. The published `@deepseek-ai/dsh` package is upstream DeepSeek Harness without this checkout's plugins.

```sh
npx @deepseek-ai/dsh web
```

The command starts the Web UI at `http://127.0.0.1:3080` by default and opens it in the default browser for a local launch. An SSH launch only prints the host URL because the SSH client or editor owns the local forwarded address. Pass `--no-open` to run the server without opening a browser. See [Web UI guide](docs/user/guide/index.md).

### Run from source

Needs Node.js 22.19+ (or 24+) and pnpm. Set `DEEPSEEK_API_KEY` (or write it into `$DSH_HOME` per upstream docs).

```sh
git clone https://github.com/cichengzi/StarRailwayAgent.git
cd StarRailwayAgent
pnpm install
pnpm run build
pnpm dsh web
```

`pnpm run build` prepares the repository artifacts. `pnpm dsh web` uses those built artifacts without rebuilding. The UI is at `http://127.0.0.1:3080`. For client-plugin HMR, also run `pnpm run dev:web`.

## Restore the official look

In `packages/bundle/web-app/cordis.patch.yml`:

1. Remove `disabled: true` from `ui-brand-official`
2. Add `disabled: true` to `ui-star-rail` (or delete that row)
3. Restore the original persona sentence in the standard preset

Then `pnpm run build` and `pnpm dsh web` again.

## Community and support

- Feel free to submit feedback or bug reports through [GitHub Discussions](https://github.com/deepseek-ai/deepseek-harness/discussions).
- Add the [`dsh-plugin`](https://github.com/topics/dsh-plugin) topic to your plugin repository for discoverability.
- Join <a href="https://discord.gg/Ycq5dCaS4">DeepSeek Harness Discord community</a>.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

Start with the [development guide](docs/development.md) and [architecture documentation](docs/architecture.md).

For agents, follow [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)

Third-party dependencies and their licenses are disclosed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
