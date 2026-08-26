# 星穹列车 · Star Rail Agent

[English](README.md) | 中文

本仓库是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 源码，并在插件层扩展了崩坏：星穹铁道风格。

徽标与列车组语气是原创的。角色背景使用 Fandom wiki 上的官方立绘热链（默认卡芙卡），版权归 HoYoverse，仅作本机皮肤背景。

底层 harness（`dsh`）是由 [DeepSeek AI](https://deepseek.com) 开发的开源 agent harness（智能体框架）。它采用**一切皆插件**的架构，并由 [Cordis](https://github.com/cordiverse/cordis) 驱动，其设计参见论文 [_A Programming Paradigm for Spatiotemporal Composability_](https://github.com/cordiverse/paper)。

## 星穹列车皮肤

- **Web 皮肤** [`packages/client/ui-star-rail`](packages/client/ui-star-rail/README.zh.md)：星穹列车字标、四角星徽标、深蓝玻璃 token、角色立绘背景，以及标签页标题「星穹列车 · Star Rail Agent」。点击右下铭牌可切换流萤、黄泉、黑天鹅、银狼。
- **默认人格**：标准 Agent 预设把用户称作「开拓者」，语气克制、带一点旅途感，但工程纪律不变。
- **官方品牌关闭**：`ui-brand-official` 仍保留在组成里，但 `disabled: true`，避免和星穹铁道品牌抢同一个 `single` slot。

## 开发者预览

DeepSeek Harness 目前处于 _开发者预览_ 阶段，正在快速迭代。**未来将出现破坏兼容性的变更。**

<a id="run"></a>

## 运行

### 通过 `npm` 运行

本皮肤不在 npm 上。已发布的 `@deepseek-ai/dsh` 包是上游 DeepSeek Harness，不含本仓库的插件。

```sh
npx @deepseek-ai/dsh web
```

该命令默认会在 `http://127.0.0.1:3080` 启动 Web UI，本机启动时还会用默认浏览器打开页面。通过 SSH 启动时只打印宿主机 URL，因为本地转发地址由 SSH 客户端或编辑器持有。传入 `--no-open` 可仅运行服务器而不打开浏览器。详见 [Web UI 指南](docs/user/guide/index.zh.md)。

<a id="run-from-source"></a>

### 从源码运行

需要 Node.js 22.19+（或 24+）和 pnpm。配置 `DEEPSEEK_API_KEY`（或按上游文档写入 `$DSH_HOME`）。

```sh
git clone https://github.com/cichengzi/StarRailwayAgent.git
cd StarRailwayAgent
pnpm install
pnpm run build
pnpm dsh web
```

`pnpm run build` 会准备仓库产物。`pnpm dsh web` 会直接使用这些已构建产物，不会重新构建。界面在 `http://127.0.0.1:3080`。客户端插件热重载请再运行 `pnpm run dev:web`。

## 恢复官方外观

在 `packages/bundle/web-app/cordis.patch.yml` 中：

1. 去掉 `ui-brand-official` 的 `disabled: true`
2. 给 `ui-star-rail` 加上 `disabled: true`（或删除该行）
3. 把标准预设里的 persona 改回原句

然后重新 `pnpm run build` 并启动 `pnpm dsh web`。

## 社区与支持

- 欢迎通过 [GitHub Discussions](https://github.com/deepseek-ai/deepseek-harness/discussions) 提交反馈或 bug 报告。
- 为你的插件仓库添加 [`dsh-plugin`](https://github.com/topics/dsh-plugin) 话题，便于被发现。
- 欢迎加入 DeepSeek Harness 企微群：扫码添加企微小助手并填写入群问卷，完成后小助手会邀请你入群。

<table>
  <thead>
    <tr>
      <th align="center">企微小助手</th>
      <th align="center">入群问卷</th>
      <th align="center">微信公众号</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><img src="https://cdn.deepseek.com/harness/readme/community-wecom-assistant.png" alt="DeepSeek Harness 企微小助手二维码" width="180" height="180"></td>
      <td align="center"><a href="https://trtgsjkv6r.feishu.cn/share/base/form/shrcnIt5twSVdLGD52KJBckGCgg"><img src="https://cdn.deepseek.com/harness/readme/community-wecom-survey.png" alt="DeepSeek Harness 入群问卷二维码" width="180" height="180"></a></td>
      <td align="center"><img src="https://cdn.deepseek.com/harness/readme/community-wechat-official-account.png" alt="DeepSeek Harness 团队微信公众号二维码" width="180" height="180"></td>
    </tr>
  </tbody>
</table>

## 参与贡献

参见 [CONTRIBUTING.md](CONTRIBUTING.zh.md)。

## 开发

请先阅读[开发指南](docs/development.zh.md)与[架构文档](docs/architecture.zh.md)。

面向 agent：请遵循 [AGENTS.md](AGENTS.md)。

## 许可证

[MIT](LICENSE)

第三方依赖及其许可证见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
