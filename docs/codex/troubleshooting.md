<script setup>
import FaqIcon from '../.vitepress/components/FaqIcon.vue'
</script>

# 常见问题

## <FaqIcon kind="question" /> 安装后，为什么普通任务里没有触发插件？ {#安装后-为什么普通任务里没有触发插件}

<FaqIcon kind="answer" /> **解答** 插件会按当前任务目录识别 ConvFusion 工作区。普通目录只在你明确请求创建项目、导入 ConvFusion 研究资料或打开工作台时处理相应操作。

- 新项目请按[快速开始](./quick-start.md)提供研究主题。
- 已有项目请检查当前任务目录及其 `workspace/` 是否包含正确的 ConvFusion 研究文件。
- 希望自动加载上下文时，核对 Codex 中的 Hooks 是否已审核并启用。

## <FaqIcon kind="question" /> 工作区已经有资料，为什么侧面板没有显示进展？ {#工作区已经有资料-为什么侧面板没有显示进展}

<FaqIcon kind="answer" /> **解答** 在 Codex 桌面版中，回到目标项目的聊天，按[研究进展入口](./workbench.md#从当前项目看进展)打开右侧面板。检查当前聊天是否绑定正确的任务目录。若能看到项目状态但缺少最近一轮报告，核对 Hooks 是否启用，再完成一轮研究。

## <FaqIcon kind="question" /> GPU 主机列表为空怎么办？ {#gpu-主机列表为空怎么办}

<FaqIcon kind="answer" /> **解答**

1. 确认「研究网络」已经登录。
2. 核对工作台的服务器地址和账号，确认管理员把 GPU 主机分配到这一个账号。
3. 点击 **刷新列表**。刷新失败时可能继续显示上一次加载的列表，界面会提示。

## <FaqIcon kind="question" /> 卡片显示「本机密钥缺失」或「Tailscale 待接受」 {#卡片显示「本机密钥缺失」或「tailscale-待接受」}

<FaqIcon kind="answer" /> **解答**

- **本机密钥缺失**：先在申请 Docker 实验环境的设备上验证。如果更换了设备，请联系管理员确认访问处理方式。
- **Tailscale 待接受**：通过邀请邮件使用与分配记录一致的 Tailscale 账号接受共享。
- **Tailscale 账号不一致**：核对接收邀请的账号，并联系管理员处理分配记录。

## <FaqIcon kind="question" /> 「查询状态」显示未知，或状态消失了 {#「查询状态」显示未知-或状态消失了}

<FaqIcon kind="answer" /> **解答** 「未知」表示本次查询未能确认共享 GPU 负载。检查 Tailscale 连接，再按需重新查询。状态和资源详情只保留 1 分钟，过期后自动隐藏。

## <FaqIcon kind="question" /> 怎样明确要求只看结果？ {#怎样明确要求只看结果}

<FaqIcon kind="answer" /> **解答** 可以在聊天中说：「只检查与分析，把结论放在聊天里，不写入工作区，也不执行实验。」若还要求全程离线，一并写明「本轮不联网，不使用 DCRM」。

## <FaqIcon kind="question" /> 下载了研究资料，原项目会被覆盖吗？ {#下载了研究资料-原项目会被覆盖吗}

<FaqIcon kind="answer" /> **解答** 下载保存的是归档。同步流程会先比较归档和当前工作区，再由你确认如何处理。若归档属于不同研究，先核对备份和替换方案。具体步骤见[账号、研究网络与同步](./research-network.md#下载与同步研究资料)。
