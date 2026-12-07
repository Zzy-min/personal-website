import { recentProjects, recentTimeline } from './recent-projects';

export interface SiteConfig {
  site: SiteInfo;
  profile: Profile;
  metrics: Metric[];
  projects: Project[];
  posts: Post[];
  timeline: TimelineItem[];
  navigation: Navigation[];
  socials: Social[];
}

export interface SiteInfo {
  name: string;
  domain: string;
  github: string;
  blog: string;
  resume: string;
}

export interface Profile {
  name: string;
  birthday?: string;
  role: string;
  headline: string;
  positioning: string;
  intro: string;
  location: string;
  email: {
    user: string;
    domain: string;
  };
  additionalEmails?: string[];
  currentFocus: string[];
  strengths: string[];
  skills: string[];
}

export interface Metric {
  label: string;
  value: string;
  key?: string;
}

export interface Project {
  slug?: string;
  title: string;
  tier?: string;
  deliverables?: string[];
  summary: string;
  problem: string;
  outcome: string;
  highlights: string[];
  featuredOrder: number | null;
  stack: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  updatedAt: string;
  status: string;
  role?: string;
  contributions?: string[];
  aiContribution?: {
    assisted: string[];
    owned: string[];
  };
  screenshots?: ProjectScreenshot[];
  architecture?: {
    image: string;
    alt: string;
    description: string;
  };
  challenges?: ProjectChallenge[];
  verification?: ProjectVerification[];
  metrics?: ProjectMetric[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  type: 'runtime' | 'repository' | 'terminal' | 'architecture';
}

export interface ProjectChallenge {
  problem: string;
  investigation: string;
  fix: string;
  result: string;
}

export interface ProjectVerification {
  label: string;
  description: string;
  url: string;
  kind: 'source' | 'demo' | 'test' | 'commit' | 'document';
}

export interface ProjectMetric {
  label: string;
  value: string;
  evidenceUrl: string;
}

export interface Post {
  slug?: string;
  title: string;
  summary: string;
  featuredReason?: string;
  publishedAt: string;
  tags: string[];
  sourceUrl: string;
  featured: boolean;
  takeaways?: string[];
  relatedProjectSlugs?: string[];
  sections?: Array<{ heading: string; body: string }>;
}

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  type: 'blog' | 'learning' | 'project' | 'website';
  evidence?: string;
  sourceUrl?: string;
}

export interface Navigation {
  label: string;
  href: string;
}

export interface Social {
  label: string;
  href: string;
}

export const sourceData: SiteConfig = {
  site: {
    name: "张子阳的个人网站",
    domain: "https://qling.it.com",
    github: "https://github.com/Zzy-min",
    blog: "https://blog.csdn.net/Zzydzyg0618?spm=1000.2115.3001.5343",
    resume: "/张子阳-AI-Agent开发实习生-20261207.pdf"
  },
  profile: {
    name: "张子阳",
    role: "软件工程学生 / AI 应用开发者",
    headline: "把想法做成能运行、能验证的项目",
    positioning: "郑州轻工业大学软件工程大二学生（第 17 届蓝桥杯 Java 省赛二等奖），专注 AI Agent 工具链、多模型路由网关与全栈应用交付，用 Java、Python 与 TypeScript 把产品想法推进为可运行、可测试、可持续迭代的真实工程。",
    intro:
      "这里集中呈现我的代表项目（Voling 日记、轻灵 Qling）、重点参与维护的开源网关（codex-router，8 个 PR 已合并）以及线上生产系统与跨端工程（轻·棋局 XiangqiArena、Qling 出海智察、StudyLoop），每一项均附带公开源码、架构链路与真实验收证据。",
    location: "河南郑州",
    email: {
      user: "2293822701",
      domain: "qq.com"
    },
    additionalEmails: ["zzy19812007@gmail.com"],
    currentFocus: [
      "AI Agent 终端/桌面工作台、SQLite 状态机与断点恢复（Qling）",
      "多模型 Responses SSE 协议兼容、有界重试与 Windows 安全运维（codex-router）",
      "可追溯证据契约校验（Citation Contract）与自动化回归门禁",
      "Java（Undertow / PostgreSQL）/ Python（FastAPI / SQLAlchemy / Redis）/ TypeScript 全栈工程"
    ],
    strengths: [
      "先定义需求边界、数据契约与验收门禁，再推进编码实现、自动化测试与真机联调",
      "通过会话并发锁、幂等写入、有界重试与原子回滚解决并发竞态与模型调用不稳定问题",
      "坚持用公开仓库提交、包管理器分发（npm / WinGet / Scoop）和线上真实站点交付结果"
    ],
    skills: [
      "Java",
      "Python",
      "TypeScript",
      "AI Agent 开发",
      "FastAPI / Redis",
      "微信原生小程序 / React"
    ]
  },
  metrics: [
    { label: "博客文章", value: "48", key: "posts" },
    { label: "我的项目", value: "6" },
    { label: "掌握语言", value: "4" }
  ],
  projects: [
    ...recentProjects,
    {
      slug: "qling",
      title: "轻灵 Qling",
      tier: "第一梯队 · 核心代表作",
      deliverables: ["v1.5.0 四渠道发布", "WinGet & Scoop 官方源", "CLI / TUI / Desktop"],
      summary:
        "基于 TypeScript / Node.js / SQLite 构建的本地优先 AI Agent 工作台（CLI / 流式 TUI / Electron + React 桌面端），v1.5.0 已通过 GitHub Releases、npm（@qlingzzy/qling）、微软 WinGet（Zzy-min.qling）与 Scoop 四渠道正式分发，并持续推进 v2.0.0 全栈加固与基准评测。",
      problem:
        "通用 Agent CLI 往往将「模型输出完成」误判为任务完成，在长周期多步骤编码与桌面操作任务中缺少 SQLite 持久化、断点恢复、MCP 权限隔离、失败上下文保留与分域完工验收。",
      outcome:
        "我主导架构设计与核心运行时研发，实现 SQLite 会话持久化、Checkpoint/Resume、失败上下文保留、MCP/Skills/Hooks/ACP 扩展、Computer Use v3 后台画中画执行与分域结果判定 v3，并完成四渠道标准化发布及 SWE-bench / OSWorld 容器化评测闭环。",
      highlights: [
        "v1.5.0 全渠道发布：GitHub Release（内置 Node 便携包）、npm（@qlingzzy/qling）、WinGet（PR #494170）与 Scoop（Zzy-min/scoop-qling）",
        "统一 CLI / 流式 TUI / Electron + React Desktop 控制面，基于 SQLite 持久化对话、权限、任务状态与结构化运行 trace",
        "支持 Checkpoint、任务暂停与恢复、失败上下文保留及 Durable Missions 后台长任务，未完成任务绝不伪装为成功",
        "支持本地 Markdown Skills、MCP 白名单网关、生命周期 Hooks、ACP 与 OpenAI 兼容模型接口，内置全生态凭据感知路由",
        "Computer Use v3 后台可视化执行与分域结果判定 v3，并于 2026 年 12 月推进 v2.0.0 不变量加固（I1-I8 / PBT）及容器化 SWE-bench / OSWorld 评测"
      ],
      featuredOrder: 2,
      stack: ["TypeScript", "Node.js", "SQLite", "MCP", "Electron", "WinGet/npm/Scoop"],
      githubUrl: "https://github.com/Zzy-min/qling",
      demoUrl: "https://www.npmjs.com/package/@qlingzzy/qling",
      featured: true,
      updatedAt: "2026-12-06",
      status: "核心代表作 · v1.5.0 四渠道发布",
      role: "我负责项目发起、Agent 运行时与 SQLite 状态机架构、MCP 安全治理、Desktop/Computer Use 研发、自动化评测与多渠道分发。",
      contributions: [
        "设计并实现本地优先 Agent Loop、Pipeline 钩子、SQLite 持久化、Checkpoint/Resume 与失败上下文保留机制",
        "研发 MCP 工具白名单治理、Skills/Hooks/ACP 扩展体系、全生态凭据感知模型路由与 Electron Desktop 工作台",
        "推进 v1.5.0 在 GitHub Releases、npm、WinGet（PR #494170）与 Scoop 发布，并搭建 v2.0.0 不变量 PBT 与容器化 SWE-bench 评测"
      ],
      aiContribution: {
        assisted: ["协助分析局部边缘用例、生成部分 CLI 参数解析与测试脚手架"],
        owned: ["Agent 状态机架构、安全网关权限边界、断点恢复一致性、真实环境调试与四渠道发布验收"]
      },
      screenshots: [
        { src: "/projects/qling/verification.svg", alt: "轻灵项目工程验证记录", caption: "仓库真实采用的单元测试、冒烟测试、恢复门禁与四渠道包分发验证链。", type: "terminal" }
      ],
      architecture: { image: "/projects/qling/architecture.svg", alt: "轻灵 Agent Loop、SQLite 状态机与多端控制面架构图", description: "CLI / TUI / Electron Desktop 共享同一套 Agent 运行时内核，经由 MCP 白名单与凭据感知路由调度工具与模型，并将检查点与结构化 trace 写入本地 SQLite。" },
      challenges: [{
        problem: "Windows 并发会话、长任务中断恢复与无头容器评测之间容易出现状态竞争、上下文丢失或认证失败阻塞。",
        investigation: "通过单元测试、冒烟测试、结构化运行 trace 与容器化 SWE-bench 无头日志定位非原子写入与认证 fail-fast 缺失问题。",
        fix: "加固安全网关与 MCP 工具白名单，引入原子写入锁、Checkpoint 快照校验、Docker 守护进程可达性检测与失败文本捕获。",
        result: "形成单元测试、冒烟测试、PBT 不变量测试与四渠道包分发（GitHub / npm / WinGet / Scoop）完整可复查验证链。"
      }],
      verification: [
        { label: "公开源码", description: "TypeScript 核心实现、Desktop 工作台与 v2.0.0 加固演进记录", url: "https://github.com/Zzy-min/qling", kind: "source" },
        { label: "npm 官方包", description: "@qlingzzy/qling 公开发布包（v1.5.0）", url: "https://www.npmjs.com/package/@qlingzzy/qling", kind: "demo" },
        { label: "WinGet 1.5.0 合入", description: "microsoft/winget-pkgs PR #494170 (Zzy-min.qling)", url: "https://github.com/microsoft/winget-pkgs/pull/494170", kind: "commit" },
        { label: "Scoop Bucket", description: "Zzy-min/scoop-qling Windows 包管理仓库", url: "https://github.com/Zzy-min/scoop-qling", kind: "document" }
      ]
    },
    {
      slug: "xiangqi-arena",
      title: "轻·棋局 XiangqiArena",
      tier: "第三梯队 · 线上与多端工程",
      deliverables: ["xiangqiarena.com 线上运行", "Java 11 + Undertow", "10 项审计修复"],
      summary:
        "基于 Java 11 + 原生 Undertow HTTP/WebSocket + PostgreSQL 构建的三棋实时对战与 AI 复盘生产级 Web 平台（中国象棋 / 五子棋 / 围棋），通过 Cloudflare Worker/Tunnel 前门部署于 xiangqiarena.com。",
      problem:
        "把中国象棋、五子棋与围棋的异构规则校验、低延迟双人房间同步以及高算力本地 AI 引擎（Pikafish / Rapfi / KataGo）收束到同一套高可用 Java 服务中，并在持续线上运行中消除棋盘抖动、规则弹窗重叠与移动端适配缺陷。",
      outcome:
        "持续稳定运行于 xiangqiarena.com，完成双人实时对战、房间重开、断线重连与三大外部引擎进程池调度；2026 年 11 月完成全站视觉与性能治理，批量修复 BUG-001 至 BUG-010 审计缺陷并消除落子棋盘尺寸抖动。",
      highlights: [
        "Java 11 + 原生 Undertow 非阻塞 HTTP/WebSocket 服务 + HikariCP/PostgreSQL 持久化（支持 H2 测试环境）",
        "中国象棋 / 五子棋 / 围棋统一站点结构与独立规则引擎边界，完善象棋裁决与五子棋高清重绘",
        "外部引擎进程池调度与异步任务队列（Pikafish 象棋、Rapfi 五子棋、KataGo 围棋）",
        "Cloudflare Worker 前门 + Tunnel + Linux VPS 容器化可回滚部署链路",
        "2026 年 11 月落地非遮挡悬浮规则胶囊、触感按钮升级、落子零抖动修复与 BUG-001 至 BUG-010 审计收敛"
      ],
      featuredOrder: 4,
      stack: ["Java 11", "Undertow", "WebSocket", "PostgreSQL", "H2", "Engine Pool"],
      githubUrl: "https://github.com/Zzy-min/Chinese-chess",
      demoUrl: "https://www.xiangqiarena.com/",
      featured: true,
      updatedAt: "2026-11-27",
      status: "线上运行 · 持续迭代",
      role: "我负责项目发起、需求梳理、Java 后端与引擎池研发、Cloudflare/VPS 部署与跨端验收。",
      contributions: [
        "设计并实现三棋统一站点、WebSocket 房间状态同步与独立棋规校验服务",
        "封装 Pikafish / Rapfi / KataGo 引擎进程池与超时取消机制，防止高并发阻塞",
        "搭建 VPS + Caddy + Cloudflare 生产发布与软链接回滚流程，完成桌面与手机真机验收"
      ],
      aiContribution: {
        assisted: ["辅助生成局部前端样式草案、测试建议和排查假设"],
        owned: ["系统架构选型、并发队列治理、问题复现、代码审查、生产部署与最终线上验收"]
      },
      screenshots: [
        { src: "/projects/xiangqi-arena/home-desktop.png", alt: "轻棋局线上首页桌面端真实截图", caption: "已验收的生产首页（xiangqiarena.com），展示三棋入口与主导航。", type: "runtime" },
        { src: "/projects/xiangqi-arena/home-mobile.png", alt: "轻棋局线上首页手机端真实截图", caption: "390px 手机视口的生产验收记录。", type: "runtime" }
      ],
      architecture: { image: "/projects/xiangqi-arena/architecture.svg", alt: "轻棋局 Cloudflare 与 Java 服务部署架构图", description: "浏览器通过 Cloudflare Worker 前门访问 Java Undertow 源站，规则服务再通过异步队列调度三大棋类引擎。" },
      challenges: [{
        problem: "公开房间与对手走子在移动端偶发状态不同步，且浏览器频繁请求 AI 时易造成后端引擎队列堆积。",
        investigation: "用真实双端房间流程复现，结合请求日志与引擎进程句柄定位过期异步任务与刷新通知链路。",
        fix: "在服务端取消过期异步 AI 推理任务，收敛房间状态广播路径，并针对移动端棋谱与观战页面补充自适应重绘。",
        result: "桌面与 390px 手机流程完成重复验收，线上服务长期稳定运行，对应提交记录可公开复查。"
      }],
      verification: [
        { label: "公开源码", description: "持续提交记录与 Java 服务端实现代码", url: "https://github.com/Zzy-min/Chinese-chess", kind: "source" },
        { label: "线上站点", description: "xiangqiarena.com 可直接体验三棋对局流程", url: "https://www.xiangqiarena.com/", kind: "demo" },
        { label: "提交记录", description: "移动端与实时对战迭代记录", url: "https://github.com/Zzy-min/Chinese-chess/commits/main/", kind: "commit" }
      ]
    },
    {
      title: "Scoop Bucket for Qling (scoop-qling)",
      summary:
        "为轻灵 Qling 维护的 Windows Scoop 软件源仓库，提供内置便携 Node 环境的自动化版本清单与 Artifact Hash 对齐。",
      problem: "Windows 命令行用户除 npm 与 WinGet 外，还需要免全局 Node 依赖的便携式 Scoop 安装通道。",
      outcome: "完成 scoop-qling 公开 Bucket 搭建并随 v1.2.0 至 v1.5.0 持续同步更新清单与校验哈希。",
      highlights: [
        "内置便携式 Node 运行时，免系统 Node 依赖",
        "跟随 Qling 1.2.0 至 1.5.0 版本同步更新 Manifest",
        "与 WinGet、npm、GitHub Release 构成四渠道分发矩阵"
      ],
      featuredOrder: null,
      stack: ["Scoop", "Windows", "Packaging", "Automation"],
      githubUrl: "https://github.com/Zzy-min/scoop-qling",
      demoUrl: "https://github.com/Zzy-min/scoop-qling",
      featured: false,
      updatedAt: "2026-12-01",
      status: "持续维护"
    },
    {
      title: "任务级提示词工程与 Agent 协作规范",
      summary:
        "沉淀 AI 协作开发中的任务拆解、验证门禁、AGENTS.md 规则设计与子代理委派规范（Prompt Engineering & Agent Mastery）。",
      problem: "AI 辅助编程若缺少明确的验收边界与观察门禁，容易出现补丁式修改与未验证交付。",
      outcome: "在 GitHub 开源任务级提示词工程守则与 Agent 操作规范，指导多项目自动化开发与回归验证。",
      highlights: [
        "把模糊需求转化为可验证的深任务与验收标准",
        "明确先复现定位、后实施修改、再跑真实验证的工作流",
        "沉淀可复用的 AGENTS.md、Skill 与子代理协作模板"
      ],
      featuredOrder: null,
      stack: ["Prompt Engineering", "AI Agent", "Workflow", "AGENTS.md"],
      githubUrl: "https://github.com/Zzy-min/prompt-engineering",
      demoUrl: "https://github.com/Zzy-min/prompt-engineering",
      featured: false,
      updatedAt: "2026-12-01",
      status: "已开源"
    },
    {
      title: "轻灵 Trade (qling-trade)",
      summary:
        "基于 TypeScript 构建的本地优先（Local-First）A 股与 ETF 规划、模拟交易、确定性风控校验与复盘日志工作台。",
      problem: "个人交易计划与复盘常受限于零散脚本与情绪化操作，缺少确定性风控规则校验与结构化交易日志。",
      outcome: "实现了本地优先的 A 股 ETF 交易计划制定、模拟撮合、确定性风控检查与复盘日志记录工作台。",
      highlights: [
        "本地优先（Local-First）数据存储与交易计划管理",
        "确定性风控规则校验与仓位边界提示",
        "完整模拟交易记录与结构化复盘日志"
      ],
      featuredOrder: null,
      stack: ["TypeScript", "Local-First", "Risk Checks"],
      githubUrl: "https://github.com/Zzy-min/qling-trade",
      demoUrl: "https://github.com/Zzy-min/qling-trade",
      featured: false,
      updatedAt: "2026-07-28",
      status: "已开源"
    },
    {
      title: "Agent Skill Publisher",
      summary:
        "一键发布 Agent Skill 到 GitHub 的自动化工具，支持自动验证、补全文件与仓库创建。",
      problem: "手动发布 Agent Skill 流程繁琐，容易遗漏必要文件且验证不便。",
      outcome: "实现了发布流程的自动化，包括文件补全、GitHub 仓库自动创建及安装验证，显著提升了开发效率。",
      highlights: [
        "自动化补全 Skill 目录结构与必要元数据",
        "集成 GitHub API 实现一键创建与推送",
        "内置安装验证逻辑确保发布的 Skill 可用"
      ],
      featuredOrder: null,
      stack: ["Python", "Automation", "GitHub API"],
      githubUrl: "https://github.com/Zzy-min/skill-publisher",
      demoUrl: "https://github.com/Zzy-min/skill-publisher",
      featured: false,
      updatedAt: "2026-03-14",
      status: "已发布"
    },
    {
      title: "浏览器版 UI 重构（2026-03）",
      summary:
        "围绕 XiangqiGame 浏览器版做的一轮结构重塑，把旧的超长 HTML 页面拆成独立资源，并重做棋盘主舞台与抽屉侧栏布局。",
      problem: "旧网页端存在信息堆叠、移动端遮挡和维护成本高的问题，难以继续稳定迭代。",
      outcome: "完成了“棋盘主舞台 + 局阁抽屉侧栏”的重构，拆分出 index.html、app.css、app.js 三层资源，让手机端和后续 UI 迭代都更顺畅。",
      highlights: [
        "把服务端拼接的大段 HTML 拆成独立前端资源",
        "手机端改为抽屉式侧栏，减少遮挡和误触",
        "首屏优先突出棋盘、状态、步时和主要操作"
      ],
      featuredOrder: null,
      stack: ["Java", "HTML", "CSS", "JavaScript", "UI Refactor"],
      githubUrl: "https://github.com/Zzy-min/Chinese-chess",
      demoUrl: "https://www.xiangqiarena.com/",
      featured: false,
      updatedAt: "2026-03-12",
      status: "已重构"
    },
    {
      title: "ChineseChess AlphaZero",
      summary:
        "围绕中国象棋 AI 的训练与推理实验，展示对强化学习、策略搜索和 Python 工程化的兴趣。",
      problem: "在规则项目之外，继续往策略搜索和强化学习方向探索更复杂的问题空间。",
      outcome: "我把中国象棋 AI 训练作为长期实验方向，持续研究训练流程和对弈效果。",
      highlights: [
        "围绕 MCTS 和 AlphaZero 思路建模",
        "结合 Python 与 PyTorch 进行实验",
        "把研究型项目纳入作品集主线"
      ],
      featuredOrder: null,
      stack: ["Python", "PyTorch", "AlphaZero", "MCTS"],
      githubUrl: "https://github.com/Zzy-min/ChineseChess-AlphaZero",
      demoUrl: "https://github.com/Zzy-min/ChineseChess-AlphaZero",
      featured: false,
      updatedAt: "2026-02-22",
      status: "研究中"
    },
    {
      title: "Codex App 配置恢复工具",
      summary:
        "用于修复 Windows 上 Codex App 配置失效、无法切换模型或沙箱设置问题的辅助脚本。",
      problem: "Codex App 在 Windows 环境下偶尔会出现配置回退、无法保存设置的情况。",
      outcome: "开发了一套自动恢复脚本，能够快速重置并修复受损的配置文件，确保开发环境稳定。",
      highlights: [
        "针对 Windows 环境的路径与权限优化",
        "一键式修复逻辑，降低排查成本",
        "集成到个人工具箱，解决实际生产阻塞"
      ],
      featuredOrder: null,
      stack: ["Shell", "Configuration", "Recovery"],
      githubUrl: "https://github.com/Zzy-min/codex-app-config-recovery",
      demoUrl: "https://github.com/Zzy-min/codex-app-config-recovery",
      featured: false,
      updatedAt: "2026-03-14",
      status: "已完成"
    },
    {
      title: "CSDN 技术博客体系",
      summary:
        "持续输出 Java 和基础编程内容，把阶段性学习沉淀为可检索、可复习的文章集合。",
      problem: "如果学习只停留在代码仓库里，外界很难看见思考过程和进步速度。",
      outcome: "我持续把 Java 与基础编程内容写成文章，在整理和复盘中加深理解。",
      highlights: [
        "长期持续更新而不是一次性堆内容",
        "覆盖 Java、线程、基础语法和项目拆解",
        "把学习记录变成可检索的公开入口"
      ],
      featuredOrder: null,
      stack: ["CSDN", "Java", "知识管理"],
      githubUrl: "https://blog.csdn.net/Zzydzyg0618?spm=1000.2115.3001.5343",
      demoUrl: "https://blog.csdn.net/Zzydzyg0618?spm=1000.2115.3001.5343",
      featured: false,
      updatedAt: "2026-01-31",
      status: "持续更新"
    },
    {
      title: "个人品牌站点（当前）",
      summary:
      "我用这个个人站集中整理 GitHub 项目、博客文章和学习记录。",
      problem: "我的项目和文章分散在不同平台上，需要一个统一入口集中整理。",
      outcome: "我把项目、文章和成长记录整合到一个站点，并在持续更新中梳理自己的方向。",
      highlights: [
        "统一聚合项目、文章和时间线",
        "从静态站持续迁移到 Next.js 版本",
        "按项目、文章和时间线重新组织内容"
      ],
      featuredOrder: null,
      stack: ["Static Site", "Responsive UI", "SEO", "Self-hosted"],
      githubUrl: "https://github.com/Zzy-min/personal-website",
      demoUrl: "https://qling.it.com",
      featured: false,
      updatedAt: "2026-12-07",
      status: "已上线"
    }
  ],
  posts: [
    ...latestCsdnPosts,
    {
      title: "线程进阶: 无人机自动防空平台开发教程V2",
      summary: "基于Java线程的无人机防空平台仿真系统，包含窗体界面、多线程控制和事件监听等模块。",
      featuredReason: "我把项目中用到的线程知识重新整理成一篇更容易理解的教程。",
      publishedAt: "2026-01-31",
      tags: ["Java", "线程", "项目实战"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/157579489",
      featured: true
    },
    {
      title: "线程之舞：程序运行的韵律与光影",
      summary: "介绍单线程程序执行特点及多线程必要性，讲解Java创建线程的第一种方式——继承Thread类。",
      featuredReason: "我尝试用更容易理解的语言拆解抽象概念，并补充实际示例。",
      publishedAt: "2026-01-30",
      tags: ["Java", "线程"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/157543760",
      featured: true
    },
    {
      title: "Markdow文档初学",
      summary: "介绍Markdown基础语法，包括标题、文字样式、列表、代码块、引用、分割线以及表格的创建方法。",
      featuredReason: "我通过基础文章练习技术表达，也整理自己的知识结构。",
      publishedAt: "2026-01-21",
      tags: ["Markdown", "文档"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/157222951",
      featured: true
    },
    {
      title: "JAVA实战：文件管理系统1.0",
      summary: "基于Java的文件管理系统，提供文件列表查看、创建、删除、获取路径和多级目录创建功能。",
      featuredReason: "我在这篇文章中记录文件 IO 和命令式逻辑处理的实践。",
      publishedAt: "2025-11-30",
      tags: ["Java", "文件IO", "项目实战"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/155426126",
      featured: true
    },
    {
      title: "C语言经典算法：汉诺塔问题",
      summary: "通过递归思想解决汉诺塔问题，详细解释递归的核心思想和C语言完整实现代码。",
      featuredReason: "我也在持续练习算法和基础思维，并记录解题过程。",
      publishedAt: "2025-11-21",
      tags: ["C语言", "算法", "递归"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/155109096",
      featured: true
    },
    {
      title: "C语言初步学习：数组的增删查改",
      summary: "基于静态数组的动态数组操作库，提供增删查改等基本功能，包含边界检查。",
      publishedAt: "2025-10-15",
      tags: ["C语言", "数组", "数据结构"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/153349592",
      featured: true
    },
    {
      title: "C语言基础知识梳理1.0",
      summary: "C语言基础知识笔记，包含数据类型、常量与变量、运算符和常见数据结构。",
      publishedAt: "2025-10-12",
      tags: ["C语言", "基础"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/153136471",
      featured: true
    },
    {
      title: "Java数据类型与基本语法知识回顾",
      summary: "系统介绍Java编程基础知识，包括数据类型、类与对象、接口实现、数组操作和图形界面开发。",
      publishedAt: "2025-08-12",
      tags: ["Java", "基础", "GUI"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/150274200",
      featured: true
    },
    {
      title: "初步Java学习:图像处理2.0",
      summary: "基于Java的图像处理系统，实现灰度、马赛克、油画、去背景等多种滤镜效果。",
      publishedAt: "2025-08-08",
      tags: ["Java", "图像处理", "项目实战"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/150072013",
      featured: true
    },
    {
      title: "初步Java学习：图像处理1.0",
      summary: "使用Java Swing框架实现图片处理功能，包括马赛克、亮度提升、滤镜和灰度处理。",
      publishedAt: "2025-08-06",
      tags: ["Java", "图像处理", "Swing"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149974142",
      featured: true
    },
    {
      title: "初步Java学习：面向对象编程（3）",
      summary: "介绍Java Swing界面开发的实现方法，重点讲解登录界面的组件设置与功能实现。",
      publishedAt: "2025-08-03",
      tags: ["Java", "Swing", "GUI"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149884586",
      featured: true
    },
    {
      title: "初步JAVA学习：面向对象编程（2）",
      summary: "基于Java Swing的绘图板开发流程，演示MouseListener接口和Graphics对象的图形绘制。",
      publishedAt: "2025-08-01",
      tags: ["Java", "Swing", "绘图"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149782562",
      featured: true
    },
    {
      title: "初步了解Java运算与逻辑关系",
      summary: "Java编程基础涵盖算术运算、关系运算和逻辑运算，演示偶数求和和闰年计算。",
      publishedAt: "2025-06-18",
      tags: ["Java", "运算符", "逻辑"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/148746755",
      featured: false
    },
    {
      title: "Java注释的力量：提升代码可读性",
      summary: "介绍Java三种注释类型（单行、多行、文档）及最佳实践，提升代码可维护性。",
      publishedAt: "2025-07-20",
      tags: ["Java", "注释", "代码规范"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149478249",
      featured: false
    },
    {
      title: "初步JAVA学习：面向对象编程（1）",
      summary: "面向对象编程(OOP)基础介绍，通过定义类创建对象，实现代码复用和模块化。",
      publishedAt: "2025-07-25",
      tags: ["Java", "OOP", "面向对象"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149632696",
      featured: false
    },
    {
      title: "AI编程神器：通义灵码Java开发实战",
      summary: "通义灵码AI编程助手功能介绍，包括代码生成、优化建议、异常诊断和知识点讲解。",
      publishedAt: "2025-07-07",
      tags: ["Java", "AI", "开发工具"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149177415",
      featured: false
    },
    {
      title: "10招打造你的专属IDEA编程环境",
      summary: "IDEA优化指南，包括字体推荐、主题建议、界面布局和快捷键配置。",
      publishedAt: "2025-07-07",
      tags: ["IDEA", "开发工具", "配置"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149169677",
      featured: false
    },
    {
      title: "Java中的AI集成",
      summary: "介绍如何通过VSCode安装通义千问AI编程助手插件，演示其辅助Java开发的过程。",
      publishedAt: "2025-07-06",
      tags: ["Java", "AI", "VSCode"],
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/149120293",
      featured: false
    }
  ],
  timeline: [
    ...recentTimeline,
    {
      date: "2026-07-24",
      title: "开始整理 MySQL 学习笔记系列",
      description: "我发布系列第一篇，整理数据库概念、安装连接、DDL、数据类型和主外键约束，并列出后续四篇的学习计划。",
      type: "blog",
      evidence: "CSDN 原创文章 163161740",
      sourceUrl: "https://blog.csdn.net/Zzydzyg0618/article/details/163161740"
    },
    {
      date: "2026-07-25",
      title: "轻·棋局继续完善实时对战与移动端体验",
      description: "围绕公开房间实时刷新、对手走子通知、移动端棋谱和观战学习页面连续迭代，把线上问题落实为可复查的提交。",
      type: "project",
      evidence: "Git 提交 fb64145、20ac3d7、715910a",
      sourceUrl: "https://github.com/Zzy-min/Chinese-chess/commits/main/"
    },
    {
      date: "2026-07-22",
      title: "轻灵完成本地 Agent 工作流加固",
      description: "集中处理安全网关、原子状态、并发会话顺序、安全流式输出和 Windows 启动问题，并同步公开文档与真实运行能力。",
      type: "project",
      evidence: "Git 提交 ffa8947 及其前序提交",
      sourceUrl: "https://github.com/Zzy-min/qling/commits/main/"
    },
    {
      date: "2026-07-12",
      title: "重新整理个人网站",
      description: "我重新整理项目介绍、简历入口和页面结构，让自己的职责、实现过程与运行结果更清晰。",
      type: "website",
      evidence: "personal-website 提交 031141a",
      sourceUrl: "https://github.com/Zzy-min/personal-website/commit/031141a"
    },
    {
      date: "2026-04-14",
      title: "XiangqiArena 品牌升级与功能迭代",
      description: "项目正式定名 XiangqiArena，上线 xiangqiarena.com；新增对局音效、战术播报、结局展示等功能。",
      type: "project"
    },
    {
      date: "2026-04-10",
      title: "Cloudflare Worker 部署上线",
      description: "完成 Cloudflare Worker 前门 + Java 源站部署路径切换，替代旧 Render 部署。",
      type: "project"
    },
    {
      date: "2026-03-29",
      title: "XiangqiArena 多棋种支持上线",
      description: "为 XiangqiArena 增加五子棋和围棋支持，实现统一三棋站点结构，并优化在线对战体验。",
      type: "project"
    },
    {
      date: "2026-03-14",
      title: "开源 Agent Skill Publisher",
      description: "在 GitHub 发布自动化工具，简化 Agent Skill 的发布与验证流程。",
      type: "project"
    },
    {
      date: "2026-03-13",
      title: "修复浏览器端 AI 队列稳定性",
      description: "在 XiangqiGame 中取消过期异步任务，避免浏览器端 AI 请求堆积，开始把项目推进到更稳定的长期运行状态。",
      type: "project"
    },
    {
      date: "2026-03-12",
      title: "完成浏览器版 UI 重构",
      description: "把网页端改成棋盘主舞台 + 抽屉侧栏结构，并拆分静态资源，让移动端交互和后续维护都更清晰。",
      type: "project"
    },
    {
      date: "2026-03-07",
      title: "启动个人品牌网站",
      description: "开始搭建聚合 GitHub、博客和个人介绍的独立展示站点。",
      type: "website"
    },
    {
      date: "2026-01-31",
      title: "线程进阶项目",
      description: "发布无人机自动防空平台开发教程V2，展示Java多线程实战能力。",
      type: "project"
    },
    {
      date: "2026-01-30",
      title: "深入Java线程编程",
      description: "输出《线程之舞》系列文章，系统讲解多线程原理与应用。",
      type: "learning"
    },
    {
      date: "2026-01-21",
      title: "Markdown 文档学习",
      description: "学习并整理Markdown文档语法，为技术写作打好基础。",
      type: "learning"
    },
    {
      date: "2025-11-30",
      title: "文件管理系统实战",
      description: "完成基于Java的文件管理系统1.0，巩固文件IO操作知识。",
      type: "project"
    },
    {
      date: "2025-11-21",
      title: "算法学习：汉诺塔",
      description: "通过汉诺塔问题深入理解递归算法思想与C语言实现。",
      type: "learning"
    },
    {
      date: "2025-10-15",
      title: "数据结构实践",
      description: "实现数组的增删查改操作，理解静态数组模拟动态数组的方法。",
      type: "learning"
    },
    {
      date: "2025-08-12",
      title: "Java基础系统回顾",
      description: "系统整理 Java 数据类型、面向对象、接口和 GUI 开发等核心知识，开始把零散概念收束成完整知识骨架。",
      type: "learning"
    },
    {
      date: "2025-08-08",
      title: "图像处理进阶",
      description: "实现Java图像处理系统2.0，支持多种滤镜效果。",
      type: "project"
    },
    {
      date: "2025-08-06",
      title: "图像处理入门",
      description: "开始Java图像处理学习，实现马赛克、亮度调整等基础效果。",
      type: "learning"
    },
    {
      date: "2025-08-03",
      title: "Swing界面开发",
      description: "完成登录界面和绘图板相关练习，开始把 Java 学习推进到界面组件、事件监听和交互表达。",
      type: "learning"
    },
    {
      date: "2025-07-20",
      title: "建立代码表达意识",
      description: "发布《Java注释的力量：提升代码可读性》，开始把可读性和维护性当成学习的一部分。",
      type: "learning"
    },
    {
      date: "2025-07-07",
      title: "把开发工具纳入工作流",
      description: "围绕通义灵码和 IDEA 环境优化连续写作，开始把工具选择和效率方法显性化。",
      type: "learning"
    },
    {
      date: "2025-07-06",
      title: "记录 Java 与 AI 工具结合",
      description: "发布《Java中的AI集成》，把 AI 辅助编程的尝试整理成公开文章，而不是停留在零散尝试。",
      type: "blog"
    },
    {
      date: "2025-06-18",
      title: "开始连续输出 Java 入门内容",
      description: "发布《初步了解Java运算与逻辑关系》，作为当前公开技术写作可追溯的起点。",
      type: "blog"
    }
  ],
  navigation: [
    { label: "首页", href: "/" },
    { label: "项目", href: "/projects" },
    { label: "博客", href: "/blog" },
    { label: "时间线", href: "/timeline" },
    { label: "简历", href: "/resume" }
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Zzy-min" },
    { label: "CSDN", href: "https://blog.csdn.net/Zzydzyg0618?spm=1000.2115.3001.5343" },
    { label: "Email", href: "mailto:zzy19812007@gmail.com" }
  ]
};
import { latestCsdnPosts } from '../csdn-posts';
