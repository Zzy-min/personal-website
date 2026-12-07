---
slug: java-jvm-memory-and-gc
title: Java 从零到熟练（十）：JVM 内存模型与垃圾回收基础
summary: 沿着 Java 代码执行流程梳理堆、栈、元空间划分与常见垃圾回收机制，定位基础内存调优入口。
publishedAt: "2026-06-01"
tags:
  - Java
  - JVM
  - 性能优化
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161599321
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 分清线程私有的虚拟机栈与线程共享的堆/元空间，是排查 OOM 报错类型的第一步
  - 理解新生代复制算法与老年代标记-整理策略，能解释为什么短命对象回收更快
  - 在单机小内存 VPS 部署 Java 服务时，合理设置 -Xms/-Xmx 上限至关重要
---

## 运行时数据区的工程视角

当 Java 服务跑在内存有限的 Linux VPS 上时，如果不显式限制堆内存上限（`-Xmx`），很容易在高并发或引擎进程并行时触发系统 OOM Killer。

- **堆（Heap）**：存放对象实例，是 GC 的主战场；分为新生代（Eden / Survivor）与老年代。
- **虚拟机栈**：存放方法栈帧与局部变量表，深度递归失控会抛出 `StackOverflowError`。
- **元空间（Metaspace）**：使用本地内存存放类元数据，动态代理类过多时需关注上限。
