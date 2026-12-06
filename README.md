# ConvFusion 使用手册

**[在线阅读 ConvFusion 使用手册](https://convfusion.github.io/ConvFusion-docs/)**

当前手册覆盖 ConvFusion for Codex `0.7.5-codex.12`。入口位于 [docs/codex/index.md](docs/codex/index.md)。

## 本地预览

准备 Node.js 22 或更高版本，在本目录执行：

```bash
npm ci
npm run docs:dev
```

终端会显示本地预览地址。修改 `docs/codex/` 中的 Markdown 后，开发预览会自动更新。

生成静态网页：

```bash
npm run docs:build
npm run docs:preview
```

构建结果位于 `docs/.vitepress/dist/`。Codex 安装截图和工作台截图分别保存在 `docs/public/codex/install/` 和 `docs/public/codex/workbench/`。

## 更新手册

对照插件包版本和实际界面核对页面。按钮名称与插件保持一致。演示中的账号、主机和研究资料使用测试数据。
