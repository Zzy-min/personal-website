---
slug: java-concurrency-and-thread-pool
title: Java 从零到熟练（九）：并发编程基础与线程池实践
summary: 从线程创建、锁竞争到 ExecutorService 线程池配置，聚焦同步、线程通信与共享状态安全等高频易错点。
publishedAt: "2026-06-01"
tags:
  - Java
  - 并发编程
  - 线程池
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161599312
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 生产环境应显式配置有界队列与拒绝策略的 ThreadPoolExecutor，避免无界队列 OOM
  - 共享可变状态必须明确同步边界，优先使用并发容器或不可变对象减少锁争用
  - 在异步推理任务中及时取消过期 Future，能有效防止后端计算队列堆积
---

## 为什么不要随意直接 new Thread

频繁创建和销毁线程会带来高昂的上下文切换成本。在轻·棋局的 AI 引擎调度中，若前端连续落子或切局，必须由受控线程池管理工作线程，并取消尚未完成的过期异步计算：

```java
ExecutorService enginePool = Executors.newFixedThreadPool(4);
Future<String> task = enginePool.submit(() -> runEngineSearch(fen));
// 当局面已推进到下一步时，主动取消过期推理
if (!task.isDone()) {
    task.cancel(true);
}
```

理解并发原子性、可见性与线程池拒绝策略，是写出高可用后端服务的基础。
