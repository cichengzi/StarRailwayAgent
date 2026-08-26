# 星穹列车 · Star Rail Agent

本仓库是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 源码，并在插件层扩展了崩坏：星穹铁道风格。

徽标与列车组语气是原创的。角色背景使用 Fandom wiki 上的官方立绘热链（默认卡芙卡），版权归 HoYoverse，仅作本机皮肤背景。

## 扩展了什么

- **Web 皮肤** `packages/client/ui-star-rail`：星穹列车字标、四角星徽标、深蓝玻璃 token、卡芙卡等角色立绘背景，以及标签页标题「星穹列车 · Star Rail Agent」。点击右下铭牌可切换流萤、黄泉、黑天鹅、银狼。
- **默认人格**：标准 Agent 预设把用户称作「开拓者」，语气克制、带一点旅途感，但工程纪律不变。
- **官方品牌关闭**：`ui-brand-official` 仍保留在组成里，但 `disabled: true`，避免和星穹铁道品牌抢同一个 `single` slot。

## 运行

需要 Node.js 22.19+（或 24+）和 pnpm。

```sh
pnpm install
pnpm run build
pnpm dsh web
```

浏览器打开 `http://127.0.0.1:3080`。开发热重载：

```sh
pnpm run dev:web
```

配置 DeepSeek API Key（环境变量 `DEEPSEEK_API_KEY`，或按官方文档写入 `$DSH_HOME`）。

## 恢复官方外观

在 `packages/bundle/web-app/cordis.patch.yml` 中：

1. 去掉 `ui-brand-official` 的 `disabled: true`
2. 给 `ui-star-rail` 加上 `disabled: true`（或删除该行）
3. 把标准预设里的 persona 改回原句

然后重新 `pnpm run build` 并启动 `pnpm dsh web`。
