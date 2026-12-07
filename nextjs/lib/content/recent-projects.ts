import type { Project, TimelineItem } from './source';

export const recentProjects: Project[] = [
  {
    slug: 'voling',
    title: 'Voling 日记',
    tier: '第一梯队 · 核心代表作',
    deliverables: ['微信原生小程序', 'React 19 Web', 'FastAPI + SQLAlchemy + Redis'],
    summary:
      '面向微信原生小程序与 Web 的 AI 语音日记与情绪陪伴产品（TypeScript + FastAPI + SQLAlchemy + Redis），支持语音/文字录入、语音转写、情绪提炼、日记生成、语义配图、绘本、回忆日历与 Vonnie 角色陪伴。',
    problem:
      '日常情绪与思考分散在碎片化的语音和文字中，而真实移动端产品落地容易遇到录音格式差异、微信会话失效、弱网重复上传及大模型长链路并发写冲突与空响应中断等工程问题。',
    outcome:
      '我负责项目发起与全栈研发，打通微信原生小程序、React 19 Web 与 FastAPI/SQLAlchemy/Redis 后端闭环；实现微信登录、会话刷新、草稿持久化、语音上传重试、会话并发锁与幂等写入，并结合 Android/iPhone 真机排查录音、弱网恢复与跨端布局问题。',
    highlights: [
      '微信原生小程序（TypeScript / WXML / WXSS）+ React 19 Web + FastAPI / SQLAlchemy / Redis（ARQ）全栈闭环',
      '支持语音（RecorderManager / Faster Whisper）及文字录入、语音转写、内容整理、情绪提炼、日记生成与正文语义配图',
      '实现日记、绘本、回忆日历、Vonnie 角色陪伴与长期记忆检索、分享广场、点赞和收藏等完整功能',
      '针对真实生产可靠性设计微信登录、会话刷新、本地草稿持久化、语音上传重试、会话并发锁与幂等写入',
      '结合自动化测试、链路日志及 Android/iPhone 真机流程，系统排查录音格式、会话失效、弱网恢复与跨端布局问题'
    ],
    featuredOrder: 1,
    stack: ['微信原生小程序', 'React 19', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'Redis'],
    githubUrl: 'https://github.com/Zzy-min/voonie',
    demoUrl: 'https://github.com/Zzy-min/voonie#readme',
    featured: true,
    updatedAt: '2026-10-11',
    status: '核心代表作 · 持续迭代',
    role: '我负责项目发起、产品交互设计、微信原生小程序与 FastAPI 全栈研发、可靠性设计及 Android/iPhone 真机验收。',
    contributions: [
      '使用微信原生小程序、TypeScript、FastAPI、SQLAlchemy 和 Redis 构建语音转写、日记生成、绘本与分享广场闭环',
      '参与微信登录、会话刷新、草稿持久化、语音上传重试、会话并发锁与幂等写入等可靠性设计',
      '结合自动化测试、请求日志及 Android/iPhone 真机流程，定位并修复录音格式兼容、弱网恢复与跨端布局问题'
    ],
    aiContribution: {
      assisted: ['辅助生成局部前端组件样板与测试用例初稿'],
      owned: ['产品交互取舍、会话状态机与幂等锁设计、真机录音与弱网可靠性调试及验收']
    },
    architecture: {
      image: '/projects/voling/architecture.svg',
      alt: 'Voling 日记微信原生小程序、React 19 Web 与 FastAPI Redis 幂等网关架构图',
      description: '微信原生小程序与 React 19 Web 经由 FastAPI 会话锁与幂等网关及 Redis/ARQ 异步队列调度 ASR/LLM/图像服务，沉淀日记、绘本与长期记忆。'
    },
    challenges: [
      {
        problem: 'Android/iPhone 真机录音格式与弱网重传易导致会话失效或重复生成，且上游模型偶发空响应会中断日记生成链路。',
        investigation: '通过真机录音联调、小程序请求日志与后端数据库事务记录，定位无锁状态下的竞态写入、会话刷新边界与录音兼容缺陷。',
        fix: '在 FastAPI 网关层引入会话级并发锁与幂等键校验，完善微信登录/会话刷新、草稿持久化、语音上传重试与模型空响应结构化兜底。',
        result: '消除了弱网重复日记条目与前端卡死现象，真机录音、弱网恢复与跨端布局完成稳定验收。'
      }
    ],
    verification: [
      { label: '公开源码', description: 'voonie 为历史仓库名，当前产品名为 Voling 日记（含微信原生小程序、Web 与 FastAPI 后端）', url: 'https://github.com/Zzy-min/voonie', kind: 'source' },
      { label: '架构与说明', description: '功能模块、数据流与开发/上传/审核边界说明', url: 'https://github.com/Zzy-min/voonie#readme', kind: 'document' },
      { label: '提交记录', description: '并发隔离、真机录音与可靠性加固演进记录', url: 'https://github.com/Zzy-min/voonie/commits/main/', kind: 'commit' }
    ]
  },
  {
    slug: 'codex-router',
    title: 'codex-router',
    tier: '第二梯队 · 重点开源维护',
    deliverables: ['3.9k+★ 社区项目', '8 个已合并 PR (#178–#376)', '独立模块 antigravity-oauth'],
    summary:
      '面向 Codex 的外部模型路由器（GitHub 3.9k+ Stars 开源项目），为 Kimi、DeepSeek、Grok 等 Provider 提供模型接入、协议转换、配置诊断、安全迁移与回滚能力。我作为开源贡献者累计合入 8 个核心 PR（#178、#264、#295、#308、#372、#374、#375、#376），覆盖协议兼容、有界重试、Windows 安全运维与托盘体验。',
    problem:
      'Codex CLI 接入 Grok、Kimi、DeepSeek、Antigravity 等外部模型时，存在浮点形式整数触发工具参数校验失败、Responses SSE 流式工具调用丢失、推理结束未产生工具调用以及 Windows 私密文件 ACL 与托盘计划任务运维脆弱等问题。',
    outcome:
      '我主导并合入 8 个关键 PR：修复 Grok 工具参数强转与 Responses SSE 流式解析保真（#178、#264），设计 30 秒/1 MiB 上限有界重试策略（#295），重构 Windows 私密文件 ACL 与托盘启停超时/状态验证（#374、#375），落地托盘自定义图标、模型按 Provider 稳定分组（#308、#376）及 Antigravity OAuth 集成（#372，抽离为 antigravity-oauth-integration）。',
    highlights: [
      '模型与协议兼容（#178、#264）：修复 Grok 输出浮点形式整数导致 Codex 工具参数校验失败的问题；完善 Responses SSE 对 function_call、custom_tool_call、参数增量及尾部数据块的解析，确保流式转发不丢失工具调用',
      '可靠性策略（#295）：为 Grok 推理结束但未产生工具调用的场景设计一次有界重试，加入工具门控、首答保留、30 秒 / 1 MiB 上限、用量合并、日志与关闭开关',
      'Windows 安全与运维（#374、#375）：重构私密文件 ACL 设置与验证逻辑，确保仅当前用户拥有访问权限；强化计划任务托盘启停、超时、权限修复、状态验证与部署辅助',
      '产品体验与分组（#308、#376）：实现托盘自定义图标、纯图标显示与设置持久化；优化模型选择器，使不同 Provider 模型稳定分组并保持优先级一致',
      'OAuth 生态与独立模块抽离（#372）：完成 Antigravity 浏览器 OAuth 路由集成，并将认证与 v1internal 协议转换抽离为独立仓库 Zzy-min/antigravity-oauth-integration'
    ],
    featuredOrder: 3,
    stack: ['Python', 'OAuth 2.0 PKCE', 'Responses SSE', 'Windows ACL', 'LLM Gateway'],
    githubUrl: 'https://github.com/duolahypercho/codex-router',
    demoUrl: 'https://github.com/Zzy-min/antigravity-oauth-integration',
    featured: true,
    updatedAt: '2026-12-02',
    status: '开源贡献者 (8 个 PR 已合并)',
    role: '我负责作为开源贡献者提交并合入 8 个核心 PR，涵盖 Grok/Responses SSE 协议兼容、有界重试策略、Windows 私密文件 ACL 与托盘运维加固、模型分组及 Antigravity OAuth 集成。',
    contributions: [
      '模型与协议兼容：修复 Grok 浮点形式整数参数校验失败（#178），完善 Responses SSE 对 function_call / custom_tool_call / 参数增量与尾部块的流式解析（#264）',
      '可靠性与安全：设计 30 秒/1 MiB 上限有界重试策略（#295），重构 Windows 私密文件 ACL 权限验证（#374）并强化计划任务托盘启停与状态验证（#375）',
      '产品体验与 OAuth 抽离：实现托盘自定义图标与纯图标持久化（#308）、模型按 Provider 稳定分组（#376）及 Antigravity 浏览器 OAuth 集成（#372）'
    ],
    aiContribution: {
      assisted: ['辅助梳理上游协议字段映射表与边缘异常单测'],
      owned: ['SSE 流式状态机边界修复、有界重试契约设计、Windows ACL 安全策略、托盘运维验证与 8 个 PR 交付审查']
    },
    architecture: {
      image: '/projects/codex-router/architecture.svg',
      alt: 'codex-router Responses SSE 协议兼容、有界重试与 Windows 安全运维架构图',
      description: 'Codex CLI 请求经本地网关进入协议整形层（#178/#264）与有界重试保护（#295），配合 Windows ACL 与托盘控制中心（#308/#374/#375/#376）安全接入多模型 Provider。'
    },
    challenges: [
      {
        problem: 'Grok 上游偶发输出浮点形式整数、Responses SSE 尾部工具调用块截断或推理提前结束未触发工具调用，同时 Windows 私密配置存在 ACL 权限隐患。',
        investigation: '通过抓包分析原始 Responses SSE 分块流、构造整数量纲边缘用例并审计 Windows icacls/计划任务行为，定位流式解析器与重试边界缺陷。',
        fix: '合并 PR #178/#264 修复参数强转与 SSE 全生命周期事件解析，引入 30 秒/1 MiB 有界重试（#295），并重构 Windows ACL 与托盘启停/超时验证（#374/#375）。',
        result: '8 个核心 PR 全部合并入 3.9k+ Stars 主仓库，长时编码工具调用稳定性与 Windows 安全运维体验显著提升。'
      }
    ],
    verification: [
      { label: '主仓库源码', description: 'duolahypercho/codex-router 开源主仓库（3.9k+ Stars）', url: 'https://github.com/duolahypercho/codex-router', kind: 'source' },
      { label: '已合并 PR 列表', description: '我提交并已合并的 8 个 PR（#178、#264、#295、#308、#372、#374、#375、#376）', url: 'https://github.com/duolahypercho/codex-router/pulls?q=is%3Apr+author%3AZzy-min+is%3Amerged', kind: 'commit' },
      { label: '独立抽离模块', description: 'Zzy-min/antigravity-oauth-integration（OAuth 2.0 PKCE + v1internal 协议转换独立库）', url: 'https://github.com/Zzy-min/antigravity-oauth-integration', kind: 'demo' }
    ]
  },
  {
    slug: 'qling-crossborder-insight',
    title: 'Qling 出海智察',
    tier: '第三梯队 · 线上与多端工程',
    deliverables: ['306 项单元测试 0 失败', '200 例黄金评测 + 12/12 合同评测', 'React 19 + Node.js + Electron'],
    summary:
      '面向中小跨境卖家的证据优先（Evidence-First）多源市场决策工作台（React 19 + TypeScript + Node.js + Dexie + Electron + Playwright），将商品/评论 CSV、竞品与四大市场合规政策转化为可追溯的《出海投资决策备忘录》与证据 JSON。',
    problem:
      '大模型生成的市场摘要极易脱离原始数据编造评论或政策引用产生“幻觉”，真实商业决策需要每一条结论都能回查到具体评论 ID 与监管条款，并具备离线桌面可用性。',
    outcome:
      '我完成全栈工作台研发与本地商品/评论 CSV 导入闭环（支持最多 100 款商品、10,000 条评论及双指纹 1.2/1.3 导出），实现引用契约校验器、306 项单测与 14 项 Playwright E2E 门禁、200 例黄金规则评测及 12/12 真实百炼模型合同评测（0 幻觉）。',
    highlights: [
      'React 19 + TypeScript + Node.js 代理（未配置 API Key 时自动回退至本地确定性分析）+ Dexie / Zod 校验',
      '引用契约校验器（Citation Contract Validator）：强制核验 reviewId / policyId 存在于输入数据集，未知引用自动拒绝并回退',
      '完善质量门禁：306 项单元/服务端测试 0 失败、14 项 Playwright E2E、200 例黄金集评测、12/12 真实模型合同评测及 40/200 人工抽样复核',
      '覆盖美（FCC/UL）/欧（RED/WEEE/EPR）/日（PSE/技适）/英（UKCA）合规雷达、痛点四象限与视觉概念改良',
      '支持本地商品/评论 CSV 导入、HTML/PDF《出海投资决策备忘录》与含双指纹（v1.2 / v1.3）的标准证据 JSON 导出及 Electron 离线桌面版'
    ],
    featuredOrder: 5,
    stack: ['React 19', 'TypeScript', 'Node.js', 'Electron', 'Playwright', 'AI 评测'],
    githubUrl: 'https://github.com/Zzy-min/qling-crossborder-insight',
    demoUrl: 'https://github.com/Zzy-min/qling-crossborder-insight#readme',
    featured: true,
    updatedAt: '2026-12-02',
    status: '开源 · 306 项测试通过',
    role: '我负责场景设计、引用契约校验引擎、Node.js/React 全栈研发、评测集门禁与 Electron 离线桌面交付。',
    contributions: [
      '设计从本地商品/评论 CSV 导入校验、证据编码到 HTML/PDF 备忘录与双指纹证据 JSON 导出的端到端工作流',
      '构建引用契约校验器、306 项单测、14 项 Playwright E2E 与 200 例黄金评测集/12 例百炼真实模型合同评测门禁',
      '完成 React 19 Web、Node.js 可选百炼代理（含 503 自动回退）与 Electron 离线桌面端封装'
    ],
    aiContribution: {
      assisted: ['辅助生成局部图表配置与合成测试语料'],
      owned: ['引用契约规则、评测门禁口径、回退状态机与结果真实性审查']
    },
    challenges: [
      {
        problem: '大模型在跨品类长文本汇总时偶发编造不存在的评论编号或遗漏合规政策引用。',
        investigation: '通过对比 200 条黄金评测集输出与原始 CSV 证据池，定位无约束自由生成下的幻觉穿透路径。',
        fix: '引入 Citation Contract Validator 强制核验每条结论的证据 ID 存在性与字段匹配度，不合规输出自动回退至本地确定性规则引擎。',
        result: '评测门禁下的虚构引用率降至 0%，确保导出的商业决策备忘录每一条结论均可回溯至原始数据记录。'
      }
    ],
    verification: [
      { label: '公开源码', description: 'React 19 前端、FastAPI/Node 服务、Electron 桌面端与评测脚本', url: 'https://github.com/Zzy-min/qling-crossborder-insight', kind: 'source' },
      { label: '模型合同评测', description: '引用契约检查与黄金评测集验证文档', url: 'https://github.com/Zzy-min/qling-crossborder-insight/blob/main/docs/evaluation/model-contract-eval.md', kind: 'document' }
    ]
  },
  {
    slug: 'studyloop',
    title: 'StudyLoop',
    tier: '第三梯队 · 线上与多端工程',
    deliverables: ['Shipaton 参赛作品', 'Flutter + SQLite', 'RevenueCat 真机验证'],
    summary:
      '面向大学生的离线优先拍照导入与间隔重复学习伴侣（Flutter + Dart + SQLite + RevenueCat）：识别启动障碍，把任务缩成可立即执行的小行动，通过专注、反思和本地历史形成学习闭环。',
    problem:
      '面对繁重复习任务却难以开始时，传统待办软件只会堆叠焦虑，缺少将模糊任务拆解为最小行动并离线沉淀学习记录的闭环工具。',
    outcome:
      '已公开 Flutter 源码、Android 真机演示视频与 Shipaton Next Gen 参赛文档；学习记录完整保存在本地 SQLite，并完成 RevenueCat 订阅权益购买与恢复的真机验证。',
    highlights: [
      '启动障碍识别与最小可执行行动卡（Micro-Action）生成',
      '专注计时、课后反思与本地 SQLite 离线历史持久化',
      '中英双语界面切换与桌面陪伴小狗状态反馈',
      '集成 RevenueCat Test Store 完成 Pro 权益购买、持久化与恢复闭环'
    ],
    featuredOrder: 6,
    stack: ['Flutter', 'Dart', 'SQLite', 'RevenueCat'],
    githubUrl: 'https://github.com/Zzy-min/studyloop',
    demoUrl: 'https://www.youtube.com/watch?v=wFz6Qis-V9M',
    featured: true,
    updatedAt: '2026-09-30',
    status: '开源 · Next Gen 参赛作品',
    role: '我负责产品范围定义、学习闭环交互设计、Flutter 客户端开发与 Android 真机验收。',
    contributions: [
      '把学习启动阻力拆解为障碍选择、最小行动、专注计时与反思复盘四步闭环',
      '实现 Flutter 跨端界面、SQLite 本地存储与 RevenueCat 权益管理集成',
      '完成 Android 真机流程录制、验收文档整理与公开演示交付'
    ],
    aiContribution: {
      assisted: ['辅助生成局部 UI 布局代码与单元测试草案'],
      owned: ['产品机制取舍、本地数据模型设计、真机调试与最终验收证据核对']
    },
    challenges: [
      {
        problem: 'Android 离线态下切换应用或重装后，本地专注历史与 RevenueCat 订阅权益状态容易出现不同步。',
        investigation: '在 Android 真机复现弱网切后台与冷启动流程，排查 SQLite 事务提交时机与 CustomerInfo 缓存刷新顺序。',
        fix: '将专注结算落盘改为原子 SQLite 事务，并在启动与恢复购买链路中增加本地状态与 RevenueCat 远端权益的幂等合并。',
        result: '真机录屏完整验证了离线专注记录持久化及订阅购买、恢复全流程零数据丢失。'
      }
    ],
    verification: [
      { label: '公开源码', description: 'Flutter 完整工程源码与 MIT 许可证', url: 'https://github.com/Zzy-min/studyloop', kind: 'source' },
      { label: 'Android 演示', description: '93 秒真机演示视频，展示完整学习闭环与历史权益恢复证据', url: 'https://www.youtube.com/watch?v=wFz6Qis-V9M', kind: 'demo' },
      { label: '验收记录', description: 'Shipaton Next Gen 参赛路径、真机证据与发布说明', url: 'https://github.com/Zzy-min/studyloop/blob/main/docs/hackathon-build/acceptance-2026-09-30.md', kind: 'document' }
    ]
  }
];

export const recentTimeline: TimelineItem[] = [
  {
    date: '2026-12-07',
    title: '当前聚焦：轻灵 Qling v2.0.0 全栈加固与 AI Agent 实习求职',
    description:
      '在 v1.5.0 四渠道发布基础上持续推进 SQLite 状态机不变量（I1-I8）属性测试、Computer Use v3 与容器化 SWE-bench / OSWorld 评测回路；同步跟进 codex-router 协议兼容，并寻找 AI Agent 开发与全栈工程实习机会（支持远程或线下）。',
    type: 'project',
    isCurrent: true,
    evidence: 'Zzy-min/qling 公开仓库与最新简历（2026-12-07）',
    sourceUrl: 'https://github.com/Zzy-min/qling'
  },
  {
    date: '2026-12-06',
    title: '轻灵 Qling 发布 v1.5.0 四渠道并推进 v2.0.0 容器化评测与全栈加固',
    description:
      'v1.5.0 正式同步发布至 GitHub Releases、npm、微软 WinGet（PR #494170）与 Scoop Bucket（scoop-qling）；并持续迭代 Electron Desktop、Computer Use v3、分域验收 v3、I1-I8 不变量 PBT 套件与容器化 SWE-bench / OSWorld 基准评测。',
    type: 'project',
    evidence: 'Zzy-min/qling 近期提交 5c384cd / 2647390 与 microsoft/winget-pkgs PR #494170',
    sourceUrl: 'https://github.com/Zzy-min/qling'
  },
  {
    date: '2026-12-02',
    title: 'Qling 出海智察上线本地商品与评论 CSV 真实导入工作流',
    description:
      '支持本地商品与评论 CSV 读取、列映射与校验导入（最多 100 款商品 / 10,000 条评论），配合 306 项单测、14 项 E2E 与 12/12 真实模型合同评测形成完整质量门禁。',
    type: 'project',
    evidence: 'Zzy-min/qling-crossborder-insight 提交 edbd80f 与 306 tests 门禁',
    sourceUrl: 'https://github.com/Zzy-min/qling-crossborder-insight'
  },
  {
    date: '2026-11-27',
    title: '轻·棋局完成全站视觉治理与 BUG-001 至 BUG-010 审计修复',
    description:
      '修复象棋裁决与五子棋高清渲染，上线非遮挡动态悬浮规则胶囊，消除落子时棋盘尺寸抖动，并集中收敛房间加入、弹窗清理、H2 驱动与可访问性 10 项审计缺陷。',
    type: 'project',
    evidence: 'Git 提交 7886dd7、1faddef、162cd78',
    sourceUrl: 'https://github.com/Zzy-min/Chinese-chess/commits/main/'
  },
  {
    date: '2026-10-30',
    title: 'codex-router 累计合入 8 个核心 PR 并抽离 antigravity-oauth-integration',
    description:
      '在 3.9k+ Stars 的 codex-router 项目中合入 #178、#264、#295、#308、#372、#374、#375、#376 共 8 个 PR，覆盖 Grok 工具参数与 Responses SSE 流式保真、30 秒/1 MiB 有界重试、Windows ACL/托盘安全运维及模型分组，并独立抽离 Antigravity OAuth 集成模块。',
    type: 'project',
    evidence: 'duolahypercho/codex-router 8 个已合并 PR 与 Zzy-min/antigravity-oauth-integration',
    sourceUrl: 'https://github.com/duolahypercho/codex-router/pulls?q=is%3Apr+author%3AZzy-min+is%3Amerged'
  },
  {
    date: '2026-10-22',
    title: '轻灵 Qling CLI 发布至 npm 并合入微软官方 WinGet 软件源',
    description:
      '推进轻灵 Qling CLI 工程化分发，支持 MCP 网关工具白名单治理、Durable Missions 持久任务与 Checkpoint/Resume 断点恢复，正式发布 @qlingzzy/qling 并合入 microsoft/winget-pkgs（Zzy-min.qling）。',
    type: 'project',
    evidence: 'microsoft/winget-pkgs PR #402294 合入记录与 Zzy-min/qling 仓库',
    sourceUrl: 'https://github.com/Zzy-min/qling'
  },
  {
    date: '2026-10-12',
    title: '开源轻灵 Trade (qling-trade) 本地优先量化分析工作台',
    description:
      '基于 FastAPI、Next.js 与 DuckDB 构建面向 A 股与 ETF 的本地优先信号分析与仓位模拟工作台，沉淀确定性规则回测与数据契约验证实践。',
    type: 'project',
    evidence: 'Zzy-min/qling-trade 公开仓库与源码',
    sourceUrl: 'https://github.com/Zzy-min/qling-trade'
  },
  {
    date: '2026-09-30',
    title: 'StudyLoop 更新 Android 演示与验收记录',
    description:
      '整理学习启动、专注与反思流程的真机素材，公开 Next Gen 参赛演示，并单独记录商店发布剩余事项。',
    type: 'project',
    evidence: 'StudyLoop 公开 README 与 9 月 30 日验收记录',
    sourceUrl: 'https://github.com/Zzy-min/studyloop/blob/main/docs/hackathon-build/acceptance-2026-09-30.md'
  },
  {
    date: '2026-09-27',
    title: '轻·棋局修复五子棋渲染并对齐在线流程',
    description:
      '修复五子棋画布的状态判断，继续完善移动端导航、观战和在线对战流程。',
    type: 'project',
    evidence: 'Git 提交 3e408eb、a9d56aa',
    sourceUrl: 'https://github.com/Zzy-min/Chinese-chess/commit/3e408ebfaa45e76ad69da4ac3b6f3f9f4bb92632'
  },
  {
    date: '2026-09-19',
    title: 'Voling 日记持续完善小程序与 Web 全栈工作流',
    description:
      '完成微信原生小程序、React 19 Web 与 FastAPI/SQLAlchemy/Redis 后端的会话并发锁、幂等写入及空响应优雅降级，并结合 Android/iPhone 真机完成录音与弱网验收。',
    type: 'project',
    evidence: 'voonie 公开仓库与 README；日期采用仓库里程碑时间',
    sourceUrl: 'https://github.com/Zzy-min/voonie'
  },
  {
    date: '2026-08-27',
    title: '整理 Qling 出海智察的证据契约与黄金评测工作流',
    description:
      '围绕跨境市场数据、引用契约校验与决策报告迭代，建立 200 条黄金评测集回归门禁并区分本地规则回退与人工复核。',
    type: 'project',
    evidence: '公开 README 与模型合同评测报告',
    sourceUrl: 'https://github.com/Zzy-min/qling-crossborder-insight'
  },
  {
    date: '2026-08-20',
    title: '发布 DeepSeek Harness 实践指南',
    description:
      '记录安装、四种模式与插件开发实践，为站内摘要补齐原文直达链接。',
    type: 'blog',
    evidence: 'CSDN 原创文章 163927453',
    sourceUrl: 'https://blog.csdn.net/Zzydzyg0618/article/details/163927453'
  }
];
