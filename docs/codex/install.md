<script setup>
import GuideShot from '../.vitepress/components/GuideShot.vue'
</script>

# 安装与更新

## 系统要求

- 支持插件和本地 MCP 的 Codex Desktop 或 Codex CLI。
- Node.js 20 或更高版本。可运行 `node --version` 检查。
- 使用 ConvFusion.com 的研究网络和 GPU 主机时，需要能够访问对应服务器，并在工作台登录。

## 在 Codex 桌面版安装

截图用于定位设置和按钮。界面布局可能随平台和 Codex 版本变化。

### 添加插件市场

1. 打开 **设置 → 插件**。
2. 点击右上角的 **添加**，选择 **添加插件市场**。
3. 在来源输入 `ConvFusion/ConvFusion-codex`，点击 **添加市场**。

![从 Codex 插件设置打开添加市场](/codex/install/codex-install-01-add-marketplace.png)

<GuideShot src="/codex/install/codex-install-02-marketplace-source.png" alt="添加插件市场对话框中的来源字段和添加市场按钮" caption="先在「来源」填入插件仓库，再点击右下角的「添加市场」。" :size="[2502,1527]" :crop="[628,382,1250,868]" :marks='[[682,570,1141,137],[1623,1117,197,83,"down"]]' />

### 安装 ConvFusion Research

1. 在 **市场**中确认出现 **ConvFusion**，点击 **浏览目录**。
2. 切换到 **个人**分类，在 **ConvFusion** 分组找到 **ConvFusion Research**。
3. 点击 **＋**，按界面提示完成安装。安装后重新打开 Codex 或创建一个新任务。

![找到 ConvFusion 市场并打开浏览目录](/codex/install/codex-install-03-browse-directory.png)

<GuideShot src="/codex/install/codex-install-04-install-plugin.png" alt="个人分类与 ConvFusion Research 条目右边的加号" caption="切到「个人」分类，点击 ConvFusion Research 右侧的「＋」。" :size="[2502,1536]" :crop="[605,265,950,700]" />

## 在 Codex CLI 安装

在终端执行：

```bash
codex plugin marketplace add ConvFusion/ConvFusion-codex --ref main
codex plugin add convfusion-codex@convfusion
```

在新的 Codex 会话中，按[创建第一个研究项目](./quick-start.md)的步骤检查插件是否可用。

## 在桌面版启用并信任 Hooks

Hooks 用于刷新项目上下文、记录回合进展、保存 Plan 历史，以及按用户要求自动衔接后续研究。

1. 打开 **设置 → 钩子**。
2. 在 **来自插件**中选择 **ConvFusion Research**。
3. 展开钩子并完成 Codex 的信任审核。需要完整的自动化行为时，启用该插件的全部钩子。

<GuideShot src="/codex/install/codex-hooks-01-open-settings.png" alt="Codex 钩子设置的来自插件区域，框出 ConvFusion Research" caption="进入「设置 → 钩子」后，在「来自插件」中打开 ConvFusion Research。" :size="[2502,1634]" :crop="[734,310,1535,475]" />

<GuideShot src="/codex/install/codex-hooks-02-enable-hooks.png" alt="ConvFusion Research 钩子详情，右侧开关显示启用状态" caption="展开各项钩子完成信任审核。右侧蓝色开关表示已启用。" :size="[2502,1634]" :crop="[545,187,1416,1255]" />

没有启用 Hooks 时，可以通过聊天显式调用研究工具，也可以打开全局工作台。自动上下文、回合进展和自动推进依赖已信任、已启用的钩子。

## 更新插件

### Codex 桌面版

1. **完全退出 Codex**。
2. 重新打开 Codex。启动时会自动更新通过 ConvFusion 插件市场安装的插件。
3. 打开 ConvFusion 工作台，在页面顶部确认插件版本和构建时间。

在 macOS 上，也可以同时按下 `⌘ Command` + `Q` 退出 Codex。

### 命令行更新

```bash
codex plugin marketplace upgrade convfusion
```
