# @deepseek-ai/dsh-client-ui-star-rail

[English](README.md) | 中文

本包把 Web 客户端皮肤成星穹列车控制台。它用原创几何徽标和「星穹列车」字标占用 `sidebar.brand.mark`、`sidebar.brand.name` 和 `conversation.hero.brand.mark`，通过 `theme.overrideTokens` 叠一层深蓝玻璃 `--dsw-alias-*` token，注入角色立绘壁纸和星野氛围样式，并在插件生命周期内改写浏览器标签标题。

三个占位者通过嵌套的 `slots.inject()` 作为一组声明感知注册安装。因此无论该包的条目先于还是后于侧边栏和会话声明方激活，它都能工作；任一声明折叠时会撤回全部占位者，HMR 期间不会留下混合品牌。当前立绘 id 存在 `localStorage`。node 半边是空的 Loader seat。

徽标为原创几何。角色立绘从崩坏：星穹铁道 Fandom wiki CDN 热链加载，版权归 HoYoverse。

## 模型体验

无，因为本包只贡献浏览器呈现；这里没有任何内容进入模型请求。

#### KV Cache 影响

无；本包既不组装也不发送 provider 请求。

## 已知限制与暂缓事项

- **本包只提供一组 occupant** —— 要恢复官方 DeepSeek 品牌，请禁用本条目并重新启用 `ui-brand-official`。
- **客户端插件树激活前的首次绘制仍使用内置标题** —— `DSH_CLIENT_TITLE` 是构建期取值；本包在 apply 之后才改写标题。
- **立绘依赖 wiki CDN** —— CDN 不可达时背景保持深蓝底。点击右下角色铭牌可在卡芙卡、流萤、黄泉、黑天鹅、银狼之间切换。
