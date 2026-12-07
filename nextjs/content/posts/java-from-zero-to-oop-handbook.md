---
slug: java-from-zero-to-oop-handbook
title: Java 面向对象核心手记：封装、继承、多态与接口抽象
summary: 从零梳理类与对象建模、访问边界封装、继承与接口取舍以及多态分派在真实工程中的落地方式。
publishedAt: "2026-05-15"
tags:
  - Java
  - 面向对象
  - 设计基础
sourceUrl: https://blog.csdn.net/Zzydzyg0618/article/details/161589745
featured: false
relatedProjectSlugs:
  - xiangqi-arena
takeaways:
  - 优先面向接口编程而非过度使用深层继承树，能大幅降低后期模块扩展耦合度
  - 封装的核心不是机械写 getter/setter，而是保护对象内部状态不变量不被外部破坏
  - 多态让同一套房间与调度逻辑可以无缝对接象棋、五子棋与围棋三种异构规则引擎
---

## 面向接口抽象的实际收益

在学习面向对象时，最容易陷入“为了继承而继承”的误区。在轻·棋局开发中，中国象棋、五子棋和围棋的胜负裁决与走法校验完全不同，如果强行塞进一个臃肿父类会到处充满 `if/else`。

```java
public interface BoardRuleEngine {
    boolean isLegalMove(BoardState state, Move move);
    GameResult evaluateResult(BoardState state);
}
```

通过定义清晰的规则引擎接口，公共房间与 WebSocket 广播层完全不需要关心底层棋种细节，新增棋种或替换校验逻辑只需实现对应契约即可。
