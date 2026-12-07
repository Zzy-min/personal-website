---
slug: qling-v2-hardening-and-eval
title: 轻灵 Qling v1.5 → v2.0 复盘：SQLite 断点恢复、显式终态与 SWE-bench 容器评测
summary: 从 v1.5.0 四渠道发布到 v2.0.0 全栈加固，拆解轻灵如何用 SQLite 状态机、失败上下文保留与容器化 SWE-bench / OSWorld 评测避免 Agent 伪成功。
featuredReason: 最新 2026 年 12 月实战复盘：覆盖多渠道发布、状态机不变量与容器评测闭环。
publishedAt: "2026-12-06"
tags:
  - 轻灵
  - AI Agent
  - SQLite
  - 评测门禁
sourceUrl: https://github.com/Zzy-min/qling
featured: true
relatedProjectSlugs:
  - qling
takeaways:
  - Agent 运行态必须区分 succeeded / paused / exhausted / failed / canceled 显式终态，未完成任务绝不能伪装为成功
  - SQLite 原子落盘配合 Checkpoint 与失败上下文保留，是终端断开后可靠恢复的前提
  - v2.0.0 将不变量 I1-I8 纳入 PBT 属性测试，并用 Docker 无头容器跑通 SWE-bench 与 OSWorld 评测回路
---

## 为什么 v1.5.0 之后还要做全栈加固

轻灵在 `v1.5.0` 完成了 GitHub Release、npm（`@qlingzzy/qling`）、微软 WinGet（`Zzy-min.qling`，PR `#494170`）与 Scoop（`Zzy-min/scoop-qling`）四渠道分发，把 CLI、流式 TUI 与 Electron + React Desktop 收进统一控制面。

但真实长周期编码与桌面自动化任务很快暴露出更高要求：终端意外断开、容器认证失败或工具调用中断时，状态不能损坏，更不能把半成品任务标记为成功。

## SQLite 持久化与显式终态设计

运行时将对话、Checkpoint、权限策略、任务状态与结构化 trace 默认写入 `~/.qling/` 下的本地 SQLite。每次关键状态迁移都遵循“显式终态机”约束：

```ts
export type RunOutcomeStatus =
  | 'succeeded'
  | 'paused'
  | 'exhausted'
  | 'failed'
  | 'canceled';

export interface RunOutcome {
  status: RunOutcomeStatus;
  checkpointId: string;
  failureContext?: string;
  verifiedDomain?: 'coding' | 'computer_use' | 'research' | 'document';
}
```

### 关键不变量（I1–I8）

1. **未完工不标记成功**：任何未通过分域结果校验（Verification v3）的运行，只能进入 `paused`、`exhausted` 或 `failed`。
2. **保留失败上下文**：恢复任务时必须把上一次工具错误堆栈与失败摘要注入恢复上下文，防止模型原地重复犯错。
3. **跨 Agent 状态隔离**：Provider、MCP Registry、Memory 与 Dispatcher 绑定到独立实例，避免并发子任务串线。

## 容器化 SWE-bench 与 OSWorld 评测回路

12 月的 `v2.0.0` 演进重点在于跑通真实无头容器评测：先校验 Docker Daemon 可达性，在无头测试循环中捕获认证 fail-fast 失败文本，并接入壁钟时间预算收尾与结构化用量统计，确保每次改动都能通过单元测试、冒烟测试与轨迹复查。
