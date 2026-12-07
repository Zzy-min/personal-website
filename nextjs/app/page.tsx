import { Hero } from "@/components/features/Hero";
import { ContactActions } from "@/components/features/ContactActions";
import { ProjectVisualStage, type VisualSlide } from "@/components/features/ProjectVisualStage";
import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";
import { formatDate, sortByDateDesc } from "@/lib/utils";

const CODEX_ROUTER_PR_LEDGER = [
  {
    id: "#178",
    title: "修复 Grok 浮点形式整数触发 Codex 工具参数校验失败",
    url: "https://github.com/duolahypercho/codex-router/pull/178",
  },
  {
    id: "#264",
    title: "完善 Responses SSE 工具调用与尾部数据块流式解析保真",
    url: "https://github.com/duolahypercho/codex-router/pull/264",
  },
  {
    id: "#295",
    title: "设计 30s / 1 MiB 上限有界重试、首答保留与用量合并策略",
    url: "https://github.com/duolahypercho/codex-router/pull/295",
  },
  {
    id: "#372",
    title: "集成 Antigravity 浏览器 OAuth 路由并抽离独立协议仓库",
    url: "https://github.com/duolahypercho/codex-router/pull/372",
  },
  {
    id: "#374 / #375",
    title: "重构 Windows 私密文件最小 ACL 权限与计划任务托盘启停验证",
    url: "https://github.com/duolahypercho/codex-router/pull/374",
  },
  {
    id: "#308 / #376",
    title: "实现托盘自定义图标持久化与多 Provider 模型稳定分组排序",
    url: "https://github.com/duolahypercho/codex-router/pull/376",
  },
];

export default function HomePage() {
  const featuredProjects = siteData.projects
    .filter((project) => project.featured)
    .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99));
  const flagshipProjects = featuredProjects.slice(0, 2);
  const ossProject = featuredProjects[2];
  const matrixProjects = featuredProjects.slice(3, 6);
  const posts = sortByDateDesc(siteData.posts, "publishedAt").slice(0, 4);

  return (
    <div className="min-h-screen">
      <Hero />

      <section data-home-section="projects" className="home-section mx-auto max-w-6xl px-4">
        <div className="section-heading">
          <div>
            <p className="section-kicker">01 / PROJECTS</p>
            <h2>精选项目</h2>
          </div>
          <SiteLink href="/projects" className="text-link">全部项目 <span aria-hidden="true">↗</span></SiteLink>
        </div>

        {/* Layer 01: Flagship Products — Full-width 16:7 Visual Stage + 3-column Narrative Strip */}
        <div className="project-list">
          {flagshipProjects.map((project, index) => {
            const slides: VisualSlide[] = [];
            if (project.architecture) {
              slides.push({
                label: "系统架构链路",
                src: project.architecture.image,
                alt: project.architecture.alt,
              });
            }
            for (const shot of project.screenshots ?? []) {
              slides.push({
                label: shot.type === "terminal" ? "工程验证" : "运行界面",
                src: shot.src,
                alt: shot.alt,
              });
            }

            return (
              <article key={project.title} className="project-row group">
                <ProjectVisualStage
                  slides={slides}
                  caption={`${project.title} · 系统架构与工程验证`}
                />

                <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_1.25fr_0.9fr] lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#285943]">
                        {String(index + 1).padStart(2, "0")} · {project.tier ?? "核心代表作"}
                      </span>
                      <span className="project-status">{project.status}</span>
                    </div>
                    <h3 className="mt-2.5 text-2xl font-bold text-text transition-colors group-hover:text-[#285943] md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>
                  </div>

                  <div>
                    <div className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted">
                      核心工程亮点
                    </div>
                    <ul className="mt-2.5 space-y-2.5">
                      {project.highlights.slice(0, 2).map((highlight) => (
                        <li
                          key={highlight}
                          className="border-l-2 border-[#285943]/40 pl-3 text-sm leading-relaxed text-text"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      {project.deliverables && project.deliverables.length > 0 && (
                        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} 交付证据`}>
                          {project.deliverables.map((badge) => (
                            <li
                              key={badge}
                              className="rounded-md border border-emerald-900/20 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-xs font-medium text-[#285943]"
                            >
                              {badge}
                            </li>
                          ))}
                        </ul>
                      )}
                      <ul className="tag-list mt-3" aria-label={`${project.title} 技术标签`}>
                        {project.stack.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm font-semibold text-text">
                      <SiteLink href={`/projects/${project.slug}`} className="border-b border-line-dark pb-0.5 hover:border-[#285943] hover:text-[#285943]">
                        查看案例
                      </SiteLink>
                      <SiteLink href={project.githubUrl} external className="border-b border-line-dark pb-0.5 hover:border-[#285943] hover:text-[#285943]">
                        源码 ↗
                      </SiteLink>
                      <SiteLink href={project.demoUrl} external className="border-b border-line-dark pb-0.5 hover:border-[#285943] hover:text-[#285943]">
                        项目链接 ↗
                      </SiteLink>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Layer 02: Open-Source Contribution Ledger (codex-router) */}
        {ossProject && (
          <article
            data-project-layer="oss-ledger"
            className="mt-10 rounded-xl border border-line bg-surface p-6 md:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#285943]">
                    03 · {ossProject.tier ?? "重点开源维护"}
                  </span>
                  <span className="rounded-full border border-emerald-900/20 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#285943]">
                    3.9k+★ · 8 PRs 已合入
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-bold text-text md:text-3xl">{ossProject.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{ossProject.summary}</p>
                <ul className="tag-list mt-4" aria-label={`${ossProject.title} 技术标签`}>
                  {ossProject.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm font-semibold text-text">
                  <SiteLink href={`/projects/${ossProject.slug}`} className="border-b border-line-dark pb-0.5 hover:border-[#285943] hover:text-[#285943]">
                    查看案例与架构
                  </SiteLink>
                  <SiteLink href={ossProject.githubUrl} external className="border-b border-line-dark pb-0.5 hover:border-[#285943] hover:text-[#285943]">
                    上游仓库 ↗
                  </SiteLink>
                  <SiteLink href={ossProject.demoUrl} external className="border-b border-line-dark pb-0.5 hover:border-[#285943] hover:text-[#285943]">
                    独立模块 ↗
                  </SiteLink>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-surface-muted/40 p-4 md:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-muted">
                    已合并 PR 贡献账本（Merged PRs）
                  </span>
                  <SiteLink
                    href="https://github.com/duolahypercho/codex-router/pulls?q=is%3Apr+author%3AZzy-min+is%3Amerged"
                    external
                    className="font-mono text-xs font-semibold text-[#285943] hover:underline underline-offset-4"
                  >
                    全部 8 个 PR ↗
                  </SiteLink>
                </div>
                <ul className="divide-y divide-line">
                  {CODEX_ROUTER_PR_LEDGER.map((pr) => (
                    <li key={pr.id}>
                      <SiteLink
                        href={pr.url}
                        external
                        className="group flex items-baseline justify-between gap-3 py-2.5 text-sm transition-colors hover:text-[#285943]"
                      >
                        <span className="flex min-w-0 items-baseline gap-2.5">
                          <span className="shrink-0 font-mono text-xs font-bold text-[#285943]">
                            {pr.id}
                          </span>
                          <span className="text-text group-hover:text-[#285943]">{pr.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-xs text-muted group-hover:text-[#285943]" aria-hidden="true">
                          ↗
                        </span>
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        )}

        {/* Layer 03: Production & Multi-Platform 3-Column Grid */}
        {matrixProjects.length > 0 && (
          <div className="mt-12" data-project-layer="production-grid">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted">
                04 — 06 / 线上生产系统与多端工程实践
              </p>
              <span className="font-mono text-xs text-muted">点击查看完整架构与验收证据</span>
            </div>
            <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-3">
              {matrixProjects.map((project, idx) => {
                const isLive = project.slug === "xiangqi-arena";
                return (
                  <article key={project.title} className="group flex flex-col justify-between border-t-2 border-line pt-4 transition-colors hover:border-[#285943]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#285943]">{String(idx + 4).padStart(2, "0")}</span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-muted">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-emerald-600" : "bg-blue-600"}`}
                            aria-hidden="true"
                          />
                          {project.status}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-text group-hover:text-[#285943]">{project.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                      <ul className="tag-list mt-3" aria-label={`${project.title} 技术标签`}>
                        {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-3 text-xs font-semibold text-text">
                      <SiteLink href={`/projects/${project.slug}`} className="hover:text-[#285943]">查看案例</SiteLink>
                      <SiteLink href={project.githubUrl} external className="hover:text-[#285943]">源码 ↗</SiteLink>
                      <SiteLink href={project.demoUrl} external className="hover:text-[#285943]">项目链接 ↗</SiteLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section data-home-section="writing" className="home-section mx-auto max-w-6xl px-4">
        <div className="section-heading">
          <div>
            <p className="section-kicker">02 / WRITING</p>
            <h2>最近文章</h2>
          </div>
          <SiteLink href="/blog" className="text-link">全部 {siteData.posts.length} 篇文章 <span aria-hidden="true">↗</span></SiteLink>
        </div>

        <div className="article-list">
          {posts.map((post) => (
            <article key={post.sourceUrl} className="article-row group">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3>
                    <SiteLink href={post.sourceUrl} external>
                      {post.title}
                    </SiteLink>
                  </h3>
                  <span className="rounded-full border border-emerald-900/20 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#285943]">
                    CSDN ↗
                  </span>
                </div>
                <p>{post.summary}</p>
              </div>
              <span className="article-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section data-home-section="contact" className="home-section mx-auto max-w-6xl px-4 pb-20 md:pb-28">
        <div className="contact-block">
          <p className="section-kicker">03 / CONTACT</p>
          <h2>如果我的项目与你正在做的事情有关，欢迎联系我。</h2>
          <p>我目前在寻找 AI Agent 开发与全栈工程实习机会（可随时沟通 · 支持远程或线下实习）。</p>
          <ContactActions
            primaryEmail={`${siteData.profile.email.user}@${siteData.profile.email.domain}`}
            secondaryEmail={siteData.profile.additionalEmails?.[0]}
            githubUrl={siteData.site.github}
            blogUrl={siteData.site.blog}
          />
        </div>
      </section>
    </div>
  );
}
