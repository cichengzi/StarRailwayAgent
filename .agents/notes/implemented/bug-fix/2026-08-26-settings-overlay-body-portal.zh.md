# Agent Note: 设置浮层 portal 到 body，窄宽度时导航改为横排

Status: implemented

[English](2026-08-26-settings-overlay-body-portal.md) | 中文

## 问题

设置浮层是 `position: fixed; inset: 0`，渲染在侧栏底部触发器旁边。任何会成为 fixed 子孙 containing block 的祖先——`transform`、`filter`、`backdrop-filter`、`contain: paint`——都会把该浮层困在侧栏列里（`sidebarCol` 上有 `overflow: hidden`）。800px 面板被裁到轨栏宽度（收起约 56px，展开约 260px），遮罩盖不住聊天列，188px 导航轨剩下的内容列窄到装不下 General 行，于是文案逐词折行，标题栏操作叠到关闭按钮上。

浮层确实盖住视口、但视口本身不超过约 720px 时（Cursor 侧栏浏览器、分屏），同样会挤碎：`max-width: calc(100vw - 48px)` 缩小了面板，导航仍占 188px。

这与 `Modal`、`OnboardingSurface`、`ImageLightbox`、`Toast` 已经用 portal 到 `document.body` 避开的陷阱相同。设置引导框架已在 [onboarding-step-owned-takeover-chrome](2026-08-06-onboarding-step-owned-takeover-chrome.zh.md) 中移出本外壳；设置*模态*浮层仍留在侧栏树里。

## 决策

`SettingsPanel` 经 `createPortal(..., document.body)` 渲染，与 `Modal` 一致。触发器仍在 `sidebar.settings`。浮层/视口宽度不超过 720px 时，面板改为纵向：导航轨变成可换行横排，让内容列保住浮层宽度，标题栏换行而不与关闭控件重叠。

## 备选方案

**只在皮肤 CSS 里去掉 `sidebarCol` 的 `backdrop-filter`。** 主题随时可以再引入 containing block，去掉一个属性挡不住同一列上的下一个 `transform` 或 `filter`。浮层仍在 `overflow: hidden` 之下。视口过窄造成的挤碎与滤镜无关。

**用 `Modal` 原语承载设置面板。** `Modal` 只有单卡片标题栏，不托管设置外壳组合的 188px 分区导航加按分区的 slot 列。硬套会分叉 `Modal`，或在其中开一个设置专用的洞。

**在浮层上用容器查询，而不是视口媒体查询。** 若浮层仍被困在媒体查询看不到的宽度里，容器查询有用。portal 到 body 后浮层宽度等于视口，`@media (max-width: 720px)` 是同一测试，兼容面更宽。

## 影响

主题或布局在侧栏上绘制 `backdrop-filter` 或 `transform` 时，不再裁切或挤窄设置对话框。视口不超过 720px 时显示换行导航，而不是被挤碎的内容列。引导接管框架仍由步骤通过 `OnboardingSurface` 持有；此处 portal 只作用于设置模态。

## 测试

`packages/client/ui-settings-general/tests/settings-root.client.spec.tsx` 断言对话框浮层是 `document.body` 的子节点，且不在触发器的渲染容器里。既有的关闭路径、导航和引导框架测试在 portal 之后继续覆盖该面板。
