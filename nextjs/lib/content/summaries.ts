import type { Post } from "@/lib/content/source";

export const onsiteSummaries: Post[] = [
  {
    slug: "qling-v2-hardening-and-eval",
    title: "轻灵 Qling v1.5 → v2.0 复盘：SQLite 断点恢复、显式终态与 SWE-bench 容器评测",
    summary: "从 v1.5.0 四渠道发布到 v2.0.0 全栈加固，拆解轻灵如何用 SQLite 状态机、失败上下文保留与容器化 SWE-bench / OSWorld 评测避免 Agent 伪成功。",
    featuredReason: "最新 2026 年 12 月实战复盘：覆盖多渠道发布、状态机不变量与容器评测闭环。",
    publishedAt: "2026-12-06",
    tags: ["轻灵", "AI Agent", "SQLite", "评测门禁"],
    sourceUrl: "https://github.com/Zzy-min/qling",
    featured: true,
    takeaways: [
      "Agent 运行态必须区分 succeeded / paused / exhausted / failed / canceled 显式终态，未完成任务绝不能伪装为成功",
      "SQLite 原子落盘配合 Checkpoint 与失败上下文保留，是终端断开后可靠恢复的前提",
      "v2.0.0 将不变量 I1-I8 纳入 PBT 属性测试，并用 Docker 无头容器跑通 SWE-bench 与 OSWorld 评测回路"
    ],
    relatedProjectSlugs: ["qling"],
    sections: [
      {
        heading: "为什么 v1.5.0 之后还要做全栈加固",
        body: "轻灵在 v1.5.0 完成了 GitHub Release、npm、WinGet（PR #494170）与 Scoop 四渠道分发，统一了 CLI、流式 TUI 与 Electron Desktop 控制面。但真实长周期编码与桌面自动化任务很快暴露出更高要求：终端意外断开、容器认证失败或模型工具调用中断时，状态不能损坏，更不能把半成品任务标记为完成。"
      },
      {
        heading: "SQLite 持久化、显式终态与不变量门禁",
        body: "运行时将对话、Checkpoint、权限策略、任务状态与结构化 trace 默认写入本地 SQLite，关键状态转换受原子写入锁与不变量 I1-I8 约束。配合分域结果判定 v3，对 coding、computer_use、research 与 document 四类产出分别校验完工证据。"
      },
      {
        heading: "容器化 SWE-bench 与 OSWorld 闭环验证",
        body: "12 月的迭代重点放在真实基准评测的稳定性上：在 Docker 守护进程可达性校验、无头测试失败文本捕获、时间预算收尾与认证 fail-fast 落地后，评测脚本不再静默卡死，每一次改动都能通过单元测试、冒烟测试与容器轨迹复查。"
      }
    ]
  },
  {
    slug: "codex-router-eight-prs-retrospective",
    title: "为 3.9k★ 开源项目 codex-router 合入 8 个 PR：Responses SSE 保真、有界重试与 Windows ACL 实践",
    summary: "梳理为 duolahypercho/codex-router 贡献 8 个已合并 PR（#178–#376）的工程细节：如何修补流式工具调用丢失、设计 30s/1MiB 有界重试并加固 Windows 安全运维。",
    featuredReason: "开源协作一手复盘：8 个真实 PR 涵盖协议解析、有界重试与 Windows 权限安全。",
    publishedAt: "2026-12-03",
    tags: ["codex-router", "SSE", "Windows ACL", "开源贡献"],
    sourceUrl: "https://github.com/duolahypercho/codex-router/pulls?q=is%3Apr+author%3AZzy-min+is%3Amerged",
    featured: true,
    takeaways: [
      "外部模型兼容不仅是换 Base URL，更要处理浮点形式整数强转（#178）与 SSE 尾部增量块解析（#264）",
      "面向模型未触发工具调用的降级重试必须有严格边界：工具门控、首答保留与 30 秒 / 1 MiB 上限（#295）",
      "Windows 桌面工具链必须把私密文件 ACL 最小权限（#374）与计划任务托盘启停验证（#375）当成一等公民"
    ],
    relatedProjectSlugs: ["codex-router"],
    sections: [
      {
        heading: "协议兼容：别让工具调用丢在流式分块边界",
        body: "接入 Grok 等外部 Provider 时，Codex 的整数 Schema 校验会因为上游输出 1.0 这样的浮点形式整数而直接报错（#178）；而在 Responses SSE 转发链路中，function_call、custom_tool_call 的参数增量与尾部数据块若未在状态机末尾完整冲刷，就会导致工具调用凭空消失（#264）。"
      },
      {
        heading: "有界重试：给推理偶发空转加一条安全护栏",
        body: "针对 Grok 推理结束却未产生预期工具调用的场景，#295 设计了严格受控的一次有界重试：只有通过工具门控才允许重放，保留首答兜底，并设置 30 秒超时与 1 MiB 体积上限，同时合并 token 用量、写入结构化日志并提供关闭开关。"
      },
      {
        heading: "Windows 安全运维与托盘产品体验",
        body: "在桌面端与本地路由进程侧，#374 重构了私密文件的 Windows ACL 设置与校验逻辑，确保仅当前用户拥有访问权限；#375 强化了计划任务托盘启停、超时保护与状态校验；#308 与 #376 则补齐了托盘自定义图标、纯图标模式以及按 Provider 稳定分组的模型选择器。"
      }
    ]
  },
  {
    slug: "deepseek-harness-guide",
    title: "DeepSeek Harness 实践指南：从安装到自写插件，吃透「一切皆插件」",
    summary: "面向动手党的 DeepSeek Harness 教程：一键启动、工作区与权限、四种模式选型、Cordis 插件树与模型工具实战。",
    publishedAt: "2026-08-20",
    tags: ["DeepSeek", "Agent", "TypeScript", "插件开发"],
    sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/163927453",
    featured: true,
    takeaways: [
      "DeepSeek Harness 核心是一套可组合、可替换、可审计的 Agent 运行时",
      "通过 Cordis 插件树实现工具、上下文和能力的模块化解耦",
      "编写模型可见的自定义工具插件，并完成上下文挂载与排错验证"
    ],
    relatedProjectSlugs: ["qling", "codex-router"],
    sections: [
      { heading: "背景与定位", body: "DeepSeek Harness 不是又一个聊天写代码成品，而是一套面向工程师的可组合 Agent 运行时。" },
      { heading: "一切皆插件", body: "从安装配置、模式选型到实战编写 defineTool，带你把「一切皆插件」落到真实可运行的代码。" }
    ]
  },
  {
    slug: "xiangqi-arena-overview",
    title: "轻·棋局：从三棋入口到实时对战",
    summary: "复盘我如何把中国象棋、五子棋与围棋收束到同一套 Java Web 站点结构。",
    publishedAt: "2026-07-25",
    tags: ["轻棋局", "Java", "架构"],
    sourceUrl: "https://github.com/Zzy-min/Chinese-chess",
    featured: true,
    takeaways: [
      "统一入口不等于统一规则，规则边界必须独立",
      "房间状态和移动端反馈要用真实双端流程验证",
      "作品集应把部署与验收也视为实现的一部分"
    ],
    relatedProjectSlugs: ["xiangqi-arena"],
    sections: [
      { heading: "背景", body: "项目从单一象棋练习逐步扩展到三棋站点，核心难点是控制功能增长后的结构与验证成本。" },
      { heading: "我的理解", body: "公共导航、房间和用户流程可以共享，但每种棋的规则、引擎和复盘能力必须保持清晰边界。" }
    ]
  },
  {
    slug: "xiangqi-arena-deployment",
    title: "轻·棋局部署上线：release、Caddy 与回滚",
    summary: "记录静态前门、Java 源站、发布校验和可回滚上线流程。",
    publishedAt: "2026-07-24",
    tags: ["轻棋局", "部署", "运维"],
    sourceUrl: "https://github.com/Zzy-min/Chinese-chess",
    featured: true,
    takeaways: [
      "上传成功不等于发布成功",
      "软链接切换能让回滚保持简单",
      "公开域名、重定向和共存服务必须一起验证"
    ],
    relatedProjectSlugs: ["xiangqi-arena"],
    sections: [
      { heading: "背景", body: "线上站点需要在不影响既有应用的前提下持续发布，并为失败保留明确退路。" },
      { heading: "发布方法", body: "每次构建进入独立 release，校验后切换 current，再重载 Caddy；失败就切回上一版本。" }
    ]
  },
  {
    slug: "qling-architecture",
    title: "轻灵架构：本地优先的 Agent Loop",
    summary: "拆解流式 TUI、Pipeline、工具执行与验证钩子之间的关系。",
    publishedAt: "2026-07-22",
    tags: ["轻灵", "AI Agent", "TypeScript"],
    sourceUrl: "https://github.com/Zzy-min/qling",
    featured: true,
    takeaways: [
      "Agent Loop 要把工具结果重新纳入上下文",
      "Pipeline 让安全、验证和呈现保持可组合",
      "本地优先降低恢复与审计成本"
    ],
    relatedProjectSlugs: ["qling"],
    sections: [
      { heading: "问题", body: "一个可用的 CLI Agent 不只是调用模型，还要管理工具、状态、失败和用户可见反馈。" },
      { heading: "结构", body: "输入先进入 Pipeline，Agent Loop 决定工具调用，结果经过验证后再写入上下文与记忆。" }
    ]
  },
  {
    slug: "qling-memory",
    title: "轻灵记忆系统：从会话状态到可恢复任务",
    summary: "说明工作记忆、长期记忆和自动整理如何服务于真实任务恢复。",
    publishedAt: "2026-07-21",
    tags: ["轻灵", "记忆系统", "生产化"],
    sourceUrl: "https://github.com/Zzy-min/qling",
    featured: false,
    takeaways: [
      "记忆首先是状态一致性问题",
      "写入需要原子性与明确生命周期",
      "恢复能力必须用中断轨迹验证"
    ],
    relatedProjectSlugs: ["qling"],
    sections: [
      { heading: "为什么需要分层", body: "短期上下文、可复用事实和后台整理的生命周期不同，混在一个文件中会放大一致性风险。" },
      { heading: "生产化", body: "我把并发顺序、原子状态和恢复测试作为记忆能力的一部分，而不是只关注召回效果。" }
    ]
  },
  {
    slug: "hermes-workflow",
    title: "Hermes Agent 自动化工作流复盘",
    summary: "从网关健康、任务完成、文件落盘到消息送达，梳理自动化闭环。",
    publishedAt: "2026-07-20",
    tags: ["Hermes", "Agent", "自动化"],
    sourceUrl: "https://github.com/Zzy-min",
    featured: false,
    takeaways: [
      "状态文件可能过时，运行态要交叉验证",
      "任务完成、文件落盘和消息送达是三个事实",
      "限流时反复重试可能让问题更糟"
    ],
    relatedProjectSlugs: [],
    sections: [
      { heading: "背景", body: "跨进程、网关和消息平台的任务很容易出现“看起来完成”但结果没有真正送达。" },
      { heading: "验收链", body: "我分别检查进程与端口、健康接口、最新日志、目标文件以及接收端状态。" }
    ]
  },
  {
    slug: "mysql-stage-one",
    title: "MySQL 第一阶段学习笔记",
    summary: "整理数据库概念、DDL、数据类型、主键与外键约束的第一阶段知识骨架。",
    publishedAt: "2026-07-24",
    tags: ["MySQL", "数据库", "学习笔记"],
    sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/163161740",
    featured: false,
    takeaways: [
      "先理解数据模型再记语法",
      "约束是数据质量的一部分",
      "用可执行示例检验每个概念"
    ],
    relatedProjectSlugs: [],
    sections: [
      { heading: "学习范围", body: "第一阶段覆盖安装连接、库表操作、常用数据类型以及主外键约束。" },
      { heading: "学习方法", body: "每个语法点都配合最小表结构执行，错误信息也记录为理解边界的证据。" }
    ]
  }
];
