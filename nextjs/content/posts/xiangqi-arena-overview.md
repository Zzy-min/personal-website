---
slug: xiangqi-arena-overview
title: 轻·棋局：从三棋入口到实时对战
summary: 复盘把中国象棋、五子棋与围棋收束到同一套 Java 11 + Undertow Web 站点结构的架构边界与迭代方法。
publishedAt: "2026-07-25"
tags:
  - 轻棋局
  - Java
  - Undertow
  - 架构
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161148471
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 统一入口不等于统一规则，三棋共享房间与鉴权但必须保持规则引擎边界独立
  - 放弃传统重型容器，选择 Java 11 + 原生 Undertow 非阻塞服务以降低延迟与内存开销
  - 房间状态和移动端反馈必须通过真实双端流程反复验收
---

## 为什么选择原生 Undertow 而非重型容器

轻·棋局（XiangqiArena）最初只是中国象棋对战练习，后来逐步扩展为中国象棋、五子棋与围棋统一平台。面对单台轻量 VPS 需要同时承载 WebSocket 长连接、PostgreSQL 持久化与外部引擎进程池（Pikafish / Rapfi / KataGo）的约束，我放弃了沉重的传统框架，直接使用 `Java 11 + Undertow Core` 搭建非阻塞 HTTP/WebSocket 服务。

```java
Undertow server = Undertow.builder()
    .addHttpListener(18388, "0.0.0.0")
    .setHandler(Handlers.path()
        .addPrefixPath("/ws", websocket(roomWebSocketCallback))
        .addPrefixPath("/api", apiRouterHandler)
        .addPrefixPath("/", staticResourceHandler))
    .build();
```

## 共享底座与独立棋规边界

在架构拆分上，我将**账号会话、对战房间、观战广播与战绩存储**收束为公共层；而将**走子合法性校验、将帅/禁手/提子裁决、棋盘坐标重绘以及外部引擎协议适配**隔离到三种棋各自的独立模块中，避免多棋种需求叠加后互相污染。
