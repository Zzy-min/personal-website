---
slug: qling-memory
title: 轻灵记忆系统：从会话状态到可恢复任务
summary: 说明工作记忆、长期记忆、自动整理与 SQLite 原子快照如何服务于长周期 Agent 任务恢复。
publishedAt: "2026-07-21"
tags:
  - 轻灵
  - 记忆系统
  - 生产化
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161348659
featured: false
relatedProjectSlugs:
  - qling
takeaways:
  - Agent 记忆首先是状态一致性与原子落盘问题，其次才是召回问题
  - 不同生命周期的上下文需要分层存放，避免单文件覆盖损坏历史轨迹
  - 恢复能力必须通过真实中断轨迹与集成测试持续验证
---

## 为什么记忆必须分层

短期对话流、可跨会话复用的项目事实、以及后台自动整理的长期摘要具有完全不同的更新频率和写入约束。如果全部塞进同一个 JSON 文件，多轮并发写入时极易发生覆盖损坏。

## 原子写入与中断恢复

在轻灵早期版本中，我通过构造中断轨迹回放发现：流式输出途中强行中断容易留下半截工具调用状态。因此后续引入原子写入锁、SQLite 事务持久化以及 Checkpoint 快照校验，确保 `/resume` 能够从最近一个完整检查点精确续跑。
