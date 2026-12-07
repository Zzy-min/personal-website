---
slug: qling-architecture
title: 轻灵架构：本地优先的 Agent Loop 与 Pipeline 钩子
summary: 拆解轻灵 Qling 的流式 TUI、Pipeline 钩子、MCP 白名单工具执行与可验证终态之间的协作关系。
publishedAt: "2026-07-22"
tags:
  - 轻灵
  - AI Agent
  - TypeScript
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161173269
featured: false
relatedProjectSlugs:
  - qling
takeaways:
  - Agent Loop 的本质是把外部工具执行结果作为确定性观察重新纳入上下文
  - Pipeline 钩子让权限拦截、日志审计与终端流式呈现保持低耦合可组合
  - 本地优先设计把状态留在本机 ~/.qling/，显著降低中断恢复与审计排查成本
---

## 为什么 CLI Agent 不能只做“调模型转发”

多数简单命令行工具只是把对话拼给大模型再打印 stdout，一旦进入真实工程目录，立即会遇到高危命令越权、上下文截断、中断无法继续以及工具输出失真等问题。

轻灵（Qling）将输入、推理、工具执行与状态沉淀收束为单向可追踪的闭环：

```text
TUI / CLI / ACP
      ↓
Pipeline Hooks (权限策略 + 脱敏 + 上下文拼装)
      ↓
Agent Loop ↔ MCP 白名单 / 本地工具
      ↓
SQLite / Checkpoint / Trace
```

## 工具白名单与权限可解释性

每次工具调用进入执行器前都会经过策略检查，危险命令必须经用户显式确认或命中白名单规则，并通过 `/permissions explain` 清晰解释拦截原因，拒绝把安全控制做成隐藏黑盒。
