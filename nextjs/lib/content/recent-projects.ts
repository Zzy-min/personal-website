import type { Project, TimelineItem } from './source';

export const recentProjects: Project[] = [
  {
    slug: 'voling',
    title: 'Voling 日记',
    tier: '第一梯队 · 核心代表作',
    deliverables: ['Taro 微信小程序', 'React 19 Web', 'FastAPI 异步网关'],
    summary:
      '面向微信小程序与 Web 的 AI 伴侣式情绪日记与深度复盘系统（Taro + React 19 + FastAPI + SQLAlchemy），将日常语音或文字转化为结构化日记、语义配图、绘本与长期记忆画像。',
    problem:
      '日常情绪与思考分散在碎片化的语音和文字中，传统笔记缺少情感回应与长期脉络梳理，而直接调用大模型又容易遇到并发重复提交、空响应中断与隐私边界模糊的问题。',
    outcome:
      '我完成了微信小程序端、React 19 Web 端与 FastAPI 后端的全栈闭环，落地会话级并发锁、幂等写入、空响应优雅降级与长期记忆画像提取，并补齐端到端验证测试。',
    highlights: [
      '语音/文字多模态录入、本地草稿保护与异常重试机制',
      '会话级并发锁（Session Lock）与幂等写入，防止弱网重复提交污染上下文',
      'LLM 空响应与超时优雅降级策略，保障陪伴对话与日记生成链路高可用',
      '结构化日记、正文语义配图、回忆日历与 Vonnie 伴侣长期记忆画像提取',
      '默认私密存储与显式授权分享的双层权限边界'
    ],
    featuredOrder: 1,
    stack: ['微信小程序', 'React 19', 'TypeScript', 'FastAPI', 'SQLAlchemy'],
    githubUrl: 'https://github.com/Zzy-min/voonie',
    demoUrl: 'https://github.com/Zzy-min/voonie#readme',
    featured: true,
    updatedAt: '2026-10-18',
    status: '核心代表作 · 持续迭代',
    role: '我负责产品与交互设计、前后端全栈架构、并发与降级治理及跨端验证。',
    contributions: [
      '设计从语音/文字录入到日记生成、绘本合成与长期记忆画像提取的完整业务闭环',
      '实现 FastAPI 后端会话并发锁、幂等写入契约与大模型空响应降级兜底',
      '推进 Taro 微信小程序与 React 19 Web 客户端联调及全链路自动化测试'
    ],
    aiContribution: {
      assisted: ['辅助生成局部前端组件样板与测试用例初稿'],
      owned: ['产品交互取舍、会话状态机与幂等锁设计、隐私权限边界与真机验收']
    },
    architecture: {
      image: '/projects/voling/architecture.svg',
      alt: 'Voling 日记多端客户端、FastAPI 幂等网关与长期记忆画像架构图',
      description: 'Taro 小程序与 React 19 Web 经由 FastAPI 会话锁与幂等网关调用多模态模型，完成结构化日记、语义配图与长期画像沉淀。'
    },
    challenges: [
      {
        problem: '弱网或用户连续点击时容易触发并发重复生成，且上游模型偶发空响应会导致日记流中断。',
        investigation: '通过复现小程序端连续请求日志与数据库事务记录，定位无锁状态下同一会话的竞态写入与异常穿透点。',
        fix: '在 FastAPI 网关层引入会话级并发锁与请求幂等键校验，并为模型调用补充多级超时重试与空响应结构化兜底。',
        result: '消除了重复日记条目与前端卡死现象，异常场景下仍能保持草稿完整与友好降级提示。'
      }
    ],
    verification: [
      { label: '公开源码', description: 'voonie 为历史仓库名，当前产品名为 Voling 日记（含小程序、Web 与 FastAPI 后端）', url: 'https://github.com/Zzy-min/voonie', kind: 'source' },
      { label: '架构与说明', description: '功能模块、数据流与开发/上传/审核边界说明', url: 'https://github.com/Zzy-min/voonie#readme', kind: 'document' },
      { label: '提交记录', description: '会话锁、降级策略与跨端联调演进记录', url: 'https://github.com/Zzy-min/voonie/commits/main/', kind: 'commit' }
    ]
  },
  {
    slug: 'codex-router',
    title: 'codex-router',
    tier: '第二梯队 · 重点开源维护',
    deliverables: ['3.9k+★ 社区项目', '25+ Commits 核心贡献', '独立模块 antigravity-oauth'],
    summary:
      '把外部大模型无缝接入 Codex CLI 的本地路由网关（社区 3.9k+ Stars 开源项目）。我作为核心贡献者（25+ Commits）负责多渠道 OAuth 2.0 PKCE 认证、v1internal 流式协议重塑与跨平台托盘控制中心。',
    problem:
      'Codex CLI 默认仅绑定官方单一模型源，接入 Kimi、DeepSeek、Antigravity Cloud Code Assist 等外部模型时面临 OAuth 认证协议差异、并发刷新锁冲突、SSE 流式格式不兼容及配置损坏难以回滚等工程痛点。',
    outcome:
      '我主导完成了 Kimi / DeepSeek / Antigravity 的 OAuth 2.0 PKCE 认证与并发 Session Lock，实现 OpenAI 兼容请求到 Cloud Code Assist v1internal SSE 流式协议的无损转换（并独立抽离开源为 antigravity-oauth-integration），同时交付跨平台系统托盘 Control Center 与配置原子回滚机制。',
    highlights: [
      'Kimi / DeepSeek / Antigravity Cloud Code Assist 的 OAuth 2.0 PKCE 授权闭环与 Token 自动续期',
      '并发 Session Lock 机制，解决多终端并发请求下的 Token 刷新竞态与失效雪崩',
      'OpenAI 兼容格式到 Google Cloud Code Assist v1internal SSE 流式协议的双向重塑与工具调用对齐',
      '将 Antigravity 认证与协议转换能力解耦抽离为独立可复用仓库 Zzy-min/antigravity-oauth-integration',
      '跨平台系统托盘 Control Center 图形化控制中心与配置文件原子写入/故障一键回滚'
    ],
    featuredOrder: 3,
    stack: ['Python', 'OAuth 2.0 PKCE', 'SSE 协议转换', 'LLM Gateway', '开源维护'],
    githubUrl: 'https://github.com/duolahypercho/codex-router',
    demoUrl: 'https://github.com/Zzy-min/antigravity-oauth-integration',
    featured: true,
    updatedAt: '2026-10-30',
    status: '核心贡献者 (25+ Commits)',
    role: '我负责 OAuth 2.0 PKCE 认证链路、v1internal 协议转换网关、并发会话锁与托盘控制中心研发（25+ Commits）。',
    contributions: [
      '研发并维护 Kimi、DeepSeek 与 Antigravity 渠道的 OAuth 2.0 PKCE 登录、Token 刷新与并发 Session Lock',
      '攻克 OpenAI Chat/Responses 请求到 Cloud Code Assist v1internal SSE 流式协议转换，并抽离出独立模块仓库',
      '实现跨平台托盘 Control Center 状态监控与配置文件原子备份回滚'
    ],
    aiContribution: {
      assisted: ['辅助梳理上游协议字段映射表与边缘异常单测'],
      owned: ['OAuth PKCE 状态机设计、并发锁实现、SSE 流式分块边界处理、原子回滚策略与 PR 交付审查']
    },
    architecture: {
      image: '/projects/codex-router/architecture.svg',
      alt: 'codex-router 本地路由网关、OAuth PKCE 会话锁与 v1internal 协议转换架构图',
      description: 'Codex CLI 请求经本地路由网关进入协议重塑层，由 OAuth 2.0 PKCE + Session Lock 保障凭据活性，并转换为目标上游 SSE 流。'
    },
    challenges: [
      {
        problem: '高频并发 Tool Call 下 Token 过期刷新会产生竞态覆盖，且 v1internal SSE 分块流在跨行 JSON 拼接时偶发截断。',
        investigation: '通过构造多并发压测流与抓包对比原始 SSE 帧，定位无锁刷新导致的旧 Refresh Token 重放失败及流式缓冲区边界切割缺陷。',
        fix: '引入基于文件与内存双保险的 Session Lock 串行化凭据续期，并重写 SSE 帧增量状态机解析器，同时将该核心模块独立封装为 antigravity-oauth-integration。',
        result: '长时高并发编码任务下认证续期与流式工具调用保持零中断，相关核心 PR 已合入主干并获得社区广泛使用。'
      }
    ],
    verification: [
      { label: '主仓库源码', description: 'duolahypercho/codex-router 开源主仓库（3.9k+ Stars）', url: 'https://github.com/duolahypercho/codex-router', kind: 'source' },
      { label: '独立抽离模块', description: 'Zzy-min/antigravity-oauth-integration（OAuth 2.0 PKCE + v1internal 协议转换独立库）', url: 'https://github.com/Zzy-min/antigravity-oauth-integration', kind: 'demo' },
      { label: '贡献记录', description: '我在 codex-router 主仓库的 25+ Commits 提交记录', url: 'https://github.com/duolahypercho/codex-router/commits?author=Zzy-min', kind: 'commit' }
    ]
  },
  {
    slug: 'qling-crossborder-insight',
    title: 'Qling 出海智察',
    tier: '第三梯队 · 线上与多端工程',
    deliverables: ['证据契约校验', '200 条黄金评测集', 'React 19 + Electron'],
    summary:
      '面向跨境卖家的证据优先（Evidence-First）多源市场决策工作台（React 19 + FastAPI + Electron + Playwright），将评论、竞品与政策整理成可追溯的机会分析、风险矩阵和决策报告。',
    problem:
      '大模型生成的市场摘要极易脱离原始数据产生“幻觉”，真实商业决策需要每一条结论都能回查到具体的评论、政策记录和引用依据。',
    outcome:
      '我实现了 CSV 多源数据导入、品类切换、机会分析与报告导出；内置引用契约校验器（Citation Contract Validator）与 200 条黄金评测集回归门禁，无效引用自动触发本地确定性规则回退。',
    highlights: [
      'CSV 多源数据校验、清洗与多品类横向对比分析',
      '证据链引用契约校验器（Citation Contract Validator），拦截虚构证据 ID 并触发规则回退',
      '内置 200 条黄金评测集（Golden Dataset）与自动化回归门禁，量化监控模型输出质量',
      '痛点聚类、竞品对比矩阵与目标国合规政策风险预警',
      '支持 HTML/PDF 决策备忘录与完整证据链 JSON 导出（Web 端 + Electron 桌面端 + Playwright E2E 验证）'
    ],
    featuredOrder: 5,
    stack: ['React 19', 'TypeScript', 'FastAPI', 'Electron', 'Playwright', 'AI 评测'],
    githubUrl: 'https://github.com/Zzy-min/qling-crossborder-insight',
    demoUrl: 'https://github.com/Zzy-min/qling-crossborder-insight#readme',
    featured: true,
    updatedAt: '2026-09-15',
    status: '开源 · 持续迭代',
    role: '我负责场景设计、证据契约校验引擎、评测集门禁构建与跨端报告工作流。',
    contributions: [
      '设计从多源数据导入、证据编码到决策报告导出的端到端工作流',
      '构建引用契约校验器与 200 条黄金评测集回归体系，区分规则回退与模型输出',
      '完成 React 19 Web、FastAPI 后端与 Electron 桌面封装及 Playwright E2E 测试'
    ],
    aiContribution: {
      assisted: ['辅助生成局部图表配置与合成测试语料'],
      owned: ['引用契约规则、评测门禁口径、回退状态机与结果真实性审查']
    },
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
    verification: [
      { label: '公开源码', description: 'Flutter 完整工程源码与 MIT 许可证', url: 'https://github.com/Zzy-min/studyloop', kind: 'source' },
      { label: 'Android 演示', description: '93 秒真机演示视频，展示完整学习闭环与历史权益恢复证据', url: 'https://www.youtube.com/watch?v=wFz6Qis-V9M', kind: 'demo' },
      { label: '验收记录', description: 'Shipaton Next Gen 参赛路径、真机证据与发布说明', url: 'https://github.com/Zzy-min/studyloop/blob/main/docs/hackathon-build/acceptance-2026-09-30.md', kind: 'document' }
    ]
  }
];

export const recentTimeline: TimelineItem[] = [
  {
    date: '2026-10-30',
    title: '深度参与维护 codex-router 并独立开源 antigravity-oauth-integration',
    description:
      '作为核心贡献者（25+ Commits）为 3.9k+ Stars 的 codex-router 实现 Kimi / DeepSeek / Antigravity OAuth 2.0 PKCE 认证、并发 Session Lock 与 v1internal SSE 流式协议重塑，并将核心认证转换层抽离为独立仓库。',
    type: 'project',
    evidence: 'duolahypercho/codex-router 25+ Commits 与 Zzy-min/antigravity-oauth-integration 公开仓库',
    sourceUrl: 'https://github.com/Zzy-min/antigravity-oauth-integration'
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
      '完成 Taro 微信小程序、React 19 Web 与 FastAPI 后端的会话并发锁、幂等写入及空响应优雅降级，并明确区分开发、上传、审核与正式发布边界。',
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
