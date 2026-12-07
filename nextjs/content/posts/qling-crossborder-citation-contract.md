---
slug: qling-crossborder-citation-contract
title: 证据优先（Evidence-First）：Qling 出海智察如何用引用契约与 200 例黄金集拦住模型幻觉
summary: 介绍 Qling 出海智察如何结合 Node.js 代理、引用契约校验器（Citation Contract）、306 项单测与 200 例黄金评测集实现 0 虚构引用的市场决策工作台。
publishedAt: "2026-10-07"
tags:
  - AI 评测
  - React 19
  - Node.js
  - Electron
sourceUrl: https://github.com/Zzy-min/qling-crossborder-insight
featured: false
relatedProjectSlugs:
  - qling-crossborder-insight
takeaways:
  - 模型输出的每条 reviewId 与 policyId 都必须在输入数据集中存在，未知引用直接拒绝并回退至本地规则引擎
  - 200 例黄金集规则评测与 12 例真实模型合同评测互补，前者保规则自洽，后者保真实 API 合同契合
  - 导出的《出海投资决策备忘录》附带双指纹（v1.2 / v1.3），确保证据链路可追溯
---

## 为什么商业决策不能只靠大模型摘要

跨境卖家关注的是“哪款配件差评率高”“目标国 FCC/RED/PSE 合规有何红线”。如果直接让大模型自由汇总评论，模型极易编造不存在的评论编号或混淆各国法规。

Qling 出海智察采用 **React 19 + TypeScript + Node.js (`server/`) + Dexie + Zod + Electron + Playwright** 架构，将“可追溯证据”设为硬性合同。

## 引用契约校验器（Citation Contract Validator）

所有 AI 增强输出进入前端渲染前，必须经过服务端与客户端双重契约校验：

```ts
export function validateCitations(
  output: AnalysisOutput,
  knownReviewIds: Set<string>,
  knownPolicyIds: Set<string>
): { valid: boolean; unknownIds: string[] } {
  const unknownIds: string[] = [];
  for (const item of output.claims) {
    for (const id of item.evidenceIds) {
      if (!knownReviewIds.has(id) && !knownPolicyIds.has(id)) {
        unknownIds.push(id);
      }
    }
  }
  return { valid: unknownIds.length === 0, unknownIds };
}
```

一旦发现未知引用，或未配置百炼 API Key（`/api/analyze` 返回 503），系统自动平滑回退到本地确定性分析规则，并给出重试入口。

## 质量门禁与真实导入

项目沉淀了 **306 项单元与服务端测试（0 失败）**、**14 项 Playwright E2E**、**200 例黄金评测集**与 **12/12 真实百炼合同评测（0 幻觉）**，并已支持本地商品与评论 CSV 映射导入（最多 100 款商品 / 10,000 条评论）及 HTML/PDF 决策备忘录导出。
