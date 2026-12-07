---
slug: deepseek-harness-guide
title: DeepSeek Harness 实践指南：从安装到自写插件，吃透「一切皆插件」
summary: 面向动手党的 DeepSeek Harness 教程：一键启动、工作区与权限、四种模式选型、Cordis 插件树与模型工具实战。
featuredReason: 系统拆解可组合 Agent 运行时与 Cordis 插件树的工程实践。
publishedAt: "2026-08-20"
tags:
  - DeepSeek
  - AI Agent
  - TypeScript
  - 插件开发
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/163927453
featured: true
relatedProjectSlugs:
  - qling
  - codex-router
takeaways:
  - DeepSeek Harness 核心是一套可组合、可替换、可审计的 Agent 运行时
  - 通过 Cordis 插件树实现工具、上下文和能力的模块化解耦
  - 编写模型可见的自定义工具插件，并完成上下文挂载与排错验证
---

## 背景与定位

DeepSeek Harness 不是又一个封闭的黑盒聊天助手，而是一套面向工程师的**可组合 Agent 运行时**。它将模型调用、工作区权限边界、工具调度与上下文拼装解耦成清晰的插件树。

## 四种运行模式与工作区权限

在实际研发中，可根据任务风险与自动化程度在四种模式间切换：
- **只读分析（Plan / Inspect）**：用于大型仓库根因定位与架构梳理，禁止任何文件写入。
- **交互确认（Guided）**：高风险文件修改与命令执行前逐项授权。
- **全自动门禁（Auto + Checks）**：结合测试与 Lint 门禁自动迭代修复。
- **后台长任务（Mission / Headless）**：脱离当前交互终端持续运行并记录 trace。

## 编写自定义插件工具（Cordis / defineTool）

借助插件树机制，可以把本地脚本或外部 API 封装为模型可见的工具插件，并用 Schema 约束参数输入：

```ts
export const inspectRepoTool = defineTool({
  name: 'inspect_repo_status',
  description: '读取当前工作区 Git 状态与最近提交，用于验证变更范围',
  parameters: {
    type: 'object',
    properties: {
      limit: { type: 'number', default: 5 },
    },
  },
  async execute({ limit }) {
    // 返回结构化 JSON 供 Agent Loop 消费
    return { ok: true, limit };
  },
});
```

这种“一切皆插件”的组织方式，也直接启发了轻灵 Qling 后续的 Skills、Hooks 与 MCP 白名单治理架构。
