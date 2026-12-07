---
slug: xiangqi-arena-engine-and-websocket
title: 轻·棋局（二）：Java Undertow WebSocket 房间同步与引擎池设计
summary: 剖析轻·棋局后端如何通过 Undertow WebSocket 广播对局状态，并利用超时取消机制安全调度外部棋类引擎。
publishedAt: "2026-05-18"
tags:
  - 轻棋局
  - Java
  - WebSocket
  - Engine Pool
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161148493
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 房间走子广播与客户端确认必须幂等，防止弱网重连后棋盘局面错位
  - 外部引擎（Pikafish / Rapfi / KataGo）作为长驻子进程池化管理，避免每步冷启动开销
  - 当新走子到达或房间关闭时立即终止过期引擎搜索，保障多房间并发流畅度
---

## WebSocket 状态同步与断线恢复

双人实时对弈平台最容易出 Bug 的环节是“一方断线重连”或“手机端切后台回来”。在服务端维护权威局面版本号（`ply` / `revision`），每次走子广播携带完整局面校验和，客户端发现版本号跳跃时立即触发全量快照重拉，从根源消除状态漂移。

## 外部棋类引擎进程池调度

由于 Pikafish、Rapfi 与 KataGo 均为独立本地二进制引擎，每次请求临时拉起进程会导致数秒冷启动延迟。服务端预先维护轻量进程池，通过标准 UCI / UCCI / GTP 协议交互，并加装超时保护与过期任务取消锁。
