---
slug: studyloop-offline-first-flutter
title: StudyLoop 工程手记：用 Flutter + SQLite 打造离线优先的微行动学习伴侣
summary: 复盘 Shipaton Next Gen 参赛作品 StudyLoop 的架构取舍：如何把学习启动阻力拆解为四步离线闭环，并在 Android 真机完成 RevenueCat 权益恢复验收。
publishedAt: "2026-09-30"
tags:
  - Flutter
  - SQLite
  - RevenueCat
  - 离线优先
sourceUrl: https://github.com/Zzy-min/studyloop
featured: false
relatedProjectSlugs:
  - studyloop
takeaways:
  - 面对启动阻力时，先把模糊大任务压缩成 2 分钟最小可执行动作（Micro-Action）比堆砌复杂待办更有效
  - 学习记录与专注历史全部通过原子 SQLite 事务写入本地，确保断网与重装前状态不丢失
  - RevenueCat Test Store 购买与恢复逻辑必须在 Android 真机冷启动与弱网切换下完成端到端录屏验收
---

## 从“启动阻力”出发的产品闭环

许多学习应用失败于第一步：打开 App 看到 20 条积压任务直接劝退。StudyLoop 将学习流程简化为四个离线可用步骤：
1. **识别启动障碍**：选出此刻拖延的原因（任务太大 / 不知道从哪开始 / 注意力分散）。
2. **生成最小行动卡**：把任务缩成可立刻开始的微步骤。
3. **无干扰专注计时**：本地记录每次专注时长与中断节点。
4. **轻量课后反思**：沉淀到本机 SQLite 历史，形成连续正反馈。

## SQLite 原子落盘与权益状态合并

```dart
await db.transaction((txn) async {
  await txn.insert('focus_sessions', session.toMap());
  await txn.rawUpdate(
    'UPDATE streak_stats SET total_minutes = total_minutes + ?',
    [session.minutes],
  );
});
```

在接入 RevenueCat Test Store 后，我重点排查了 Android 离线态切换后台再恢复购买时的 `CustomerInfo` 缓存竞态，通过原子事务与启动期幂等合并保障本地记录与 Pro 权益一致，并录制 93 秒 Android 真机演示作为公开验收证据。
