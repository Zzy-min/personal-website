---
slug: codex-router-eight-prs-retrospective
title: 为 3.9k★ 开源项目 codex-router 合入 8 个 PR：Responses SSE 保真、有界重试与 Windows ACL 实践
summary: 梳理为 duolahypercho/codex-router 贡献 8 个已合并 PR（#178–#376）的工程细节：如何修补流式工具调用丢失、设计 30s/1MiB 有界重试并加固 Windows 安全运维。
featuredReason: 开源协作一手复盘：8 个真实 PR 涵盖协议解析、有界重试与 Windows 权限安全。
publishedAt: "2026-12-03"
tags:
  - codex-router
  - SSE
  - Windows ACL
  - 开源贡献
sourceUrl: https://github.com/duolahypercho/codex-router/pulls?q=is%3Apr+author%3AZzy-min+is%3Amerged
featured: true
relatedProjectSlugs:
  - codex-router
takeaways:
  - 外部模型兼容不仅是换 Base URL，更要处理浮点形式整数强转（#178）与 SSE 尾部增量块解析（#264）
  - 面向模型未触发工具调用的降级重试必须有严格边界：工具门控、首答保留与 30 秒 / 1 MiB 上限（#295）
  - Windows 桌面工具链必须把私密文件 ACL 最小权限（#374）与计划任务托盘启停验证（#375）当成一等公民
---

## 协议兼容：别让工具调用丢在流式分块边界

`duolahypercho/codex-router` 是面向 Codex CLI 的本地外部模型路由器。在实际接入 Grok、Kimi、DeepSeek 与 Antigravity 等上游 Provider 时，我累计提交并合入了 8 个核心 PR（`#178`、`#264`、`#295`、`#308`、`#372`、`#374`、`#375`、`#376`）。

第一个高频线上问题是工具参数与流式帧截断：
- **#178（整数 Schema 强转）**：Grok 偶发输出 `1.0` 这类浮点形式整数，直接触发 Codex 严格整数 Schema 校验失败。
- **#264（Responses SSE 保真）**：完善对 `function_call`、`custom_tool_call`、参数增量（delta）以及流末尾尾部数据块的解析冲刷，保证工具调用不会在流式转发中静默丢失。

## 有界重试：给推理偶发空转加一条安全护栏（#295）

当 Grok 推理结束却未产生预期的工具调用时，直接返回会让交互链路卡断；但无限制重试又会导致延迟失控与 token 翻倍。为此在 `#295` 中落地了一套严格有界重试契约：

```python
RETRY_TIMEOUT_SECONDS = 30
RETRY_MAX_BODY_BYTES = 1024 * 1024  # 1 MiB

def should_retry_progress_only(has_tools: bool, elapsed: float, size: int, enabled: bool) -> bool:
    return enabled and has_tools and elapsed <= RETRY_TIMEOUT_SECONDS and size <= RETRY_MAX_BODY_BYTES
```

每次重试只允许触发一次，保留首答用于兜底，并合并 token 用量、写入结构化日志且提供显式开关。

## Windows 安全运维与托盘体验（#308 / #374 / #375 / #376）

1. **私密文件最小权限 ACL（#374）**：重构凭据与配置文件的 Windows ACL 写入与校验逻辑，确保仅当前用户拥有访问权限。
2. **计划任务托盘韧性（#375）**：强化托盘启动/停止网关时的超时控制、权限自检与状态核验。
3. **托盘定制与模型分组（#308 / #376）**：支持自定义菜单栏图标与纯图标模式持久化，并使模型选择器按 Provider 稳定分组且优先级一致。
4. **Antigravity OAuth 集成（#372）**：将浏览器 OAuth 与 `v1internal` 流式转换集成入路由，后续抽离为独立仓库 `Zzy-min/antigravity-oauth-integration`。
