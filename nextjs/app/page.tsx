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
      {/* Act I — Foyer */}
      <Hero />

      {/* Act II — Main Exhibition */}
      <section data-home-section="projects" className="home-section mx-auto max-w-6xl px-4">
        <div className="section-heading">
          <div>
            <p className="section-kicker">01 / PROJECTS</p>
            <h2>精选项目</h2>
          </div>
          <SiteLink href="/projects" className="text-link">
            全部项目 <span aria-hidden="true">↗</span>
          </SiteLink>
        </div>

        {/* Hall 01: Flagship Products — Archival Mat Plate + Asymmetrical 2-Column Swiss Plaque */}
        <div className="project-list">
          {flagshipProjects.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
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
                  catalogCode={`FIG. ${num}`}
                  slides={slides}
                  caption={`${project.title} · 系统架构与工程验证`}
                />

                <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-serif text-2xl text-muted-light tabular-num">
                        {num}
                      </span>
                      <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">
                        {project.tier ?? "核心代表作"}
                      </span>
                      <span className="text-line-dark" aria-hidden="true">·</span>
                      <span className="project-status">{project.status}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-bold text-text transition-colors group-hover:text-accent md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-sm leading-7 text-muted md:text-[0.95rem]">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-text">
                      <SiteLink
                        href={`/projects/${project.slug}`}
                        className="border-b border-line-dark pb-0.5 transition-colors hover:border-accent hover:text-accent"
                      >
                        查看案例
                      </SiteLink>
                      <SiteLink
                        href={project.githubUrl}
                        external
                        className="border-b border-line-dark pb-0.5 transition-colors hover:border-accent hover:text-accent"
                      >
                        源码 ↗
                      </SiteLink>
                      <SiteLink
                        href={project.demoUrl}
                        external
                        className="border-b border-line-dark pb-0.5 transition-colors hover:border-accent hover:text-accent"
                      >
                        项目链接 ↗
                      </SiteLink>
                    </div>
                  </div>

                  <div className="lg:pt-1">
                    <div className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                      核心工程亮点
                    </div>
                    <ul className="mt-3 divide-y divide-line border-y border-line">
                      {project.highlights.slice(0, 2).map((highlight) => (
                        <li
                          key={highlight}
                          className="py-3.5 text-sm leading-relaxed text-text"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    {project.deliverables && project.deliverables.length > 0 && (
                      <p
                        className="mt-4 font-mono text-xs text-accent"
                        aria-label={`${project.title} 交付证据`}
                      >
                        {project.deliverables.join("  ·  ")}
                      </p>
                    )}
                    <ul className="tag-list mt-2.5" aria-label={`${project.title} 技术标签`}>
                      {project.stack.slice(0, 5).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hall 02: Open-Source Contribution Ledger — Borderless Hairline Spread */}
        {ossProject && (
          <article
            data-project-layer="oss-ledger"
            className="mt-14 border-b border-line pb-14 md:mt-16 md:pb-16"
          >
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:items-start">
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-serif text-2xl text-muted-light tabular-num">
                    03
                  </span>
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent">
                    {ossProject.tier ?? "重点开源维护"}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold text-text md:text-3xl">
                  {ossProject.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-accent">
                  3.9k+ Stars  ·  8 个核心 PR 已合入
                </p>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {ossProject.summary}
                </p>
                <ul className="tag-list mt-4" aria-label={`${ossProject.title} 技术标签`}>
                  {ossProject.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-text">
                  <SiteLink
                    href={`/projects/${ossProject.slug}`}
                    className="border-b border-line-dark pb-0.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    查看案例与架构
                  </SiteLink>
                  <SiteLink
                    href={ossProject.githubUrl}
                    external
                    className="border-b border-line-dark pb-0.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    上游仓库 ↗
                  </SiteLink>
                  <SiteLink
                    href={ossProject.demoUrl}
                    external
                    className="border-b border-line-dark pb-0.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    独立模块 ↗
                  </SiteLink>
                </div>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b border-line-dark pb-2.5">
                  <span className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                    已合并 PR 贡献账本
                  </span>
                  <SiteLink
                    href="https://github.com/duolahypercho/codex-router/pulls?q=is%3Apr+author%3AZzy-min+is%3Amerged"
                    external
                    className="font-mono text-xs font-medium text-accent hover:underline underline-offset-4"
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
                        className="group flex items-baseline justify-between gap-3 py-3 text-sm transition-colors hover:text-accent"
                      >
                        <span className="flex min-w-0 items-baseline gap-3">
                          <span className="shrink-0 font-mono text-xs font-semibold text-accent tabular-num">
                            {pr.id}
                          </span>
                          <span className="text-text transition-colors group-hover:text-accent">
                            {pr.title}
                          </span>
                        </span>
                        <span
                          className="shrink-0 font-mono text-xs text-muted-light transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        >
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

        {/* Hall 03: Production & Multi-Platform 3-Column Hairline Catalog */}
        {matrixProjects.length > 0 && (
          <div className="mt-14" data-project-layer="production-grid">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-muted-light tabular-num">
                04 — 06 / 线上生产系统与多端工程实践
              </p>
              <span className="font-mono text-xs text-muted-light">
                点击查看完整架构与验收证据
              </span>
            </div>
            <div className="grid gap-10 md:grid-cols-3 md:gap-8">
              {matrixProjects.map((project, idx) => {
                const isLive = project.slug === "xiangqi-arena";
                return (
                  <article
                    key={project.title}
                    className="group flex flex-col justify-between border-t border-line pt-5 transition-colors hover:border-accent"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg text-muted-light tabular-num">
                          {String(idx + 4).padStart(2, "0")}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-muted">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-accent" : "bg-muted-light"}`}
                            aria-hidden="true"
                          />
                          {project.status}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-bold text-text transition-colors group-hover:text-accent">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>
                      <ul className="tag-list mt-3.5" aria-label={`${project.title} 技术标签`}>
                        {project.stack.slice(0, 4).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-3.5 text-xs font-medium text-text">
                      <SiteLink href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
                        查看案例
                      </SiteLink>
                      <SiteLink href={project.githubUrl} external className="transition-colors hover:text-accent">
                        源码 ↗
                      </SiteLink>
                      <SiteLink href={project.demoUrl} external className="transition-colors hover:text-accent">
                        项目链接 ↗
                      </SiteLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Act III — Reading Room */}
      <section data-home-section="writing" className="home-section mx-auto max-w-6xl px-4">
        <div className="section-heading">
          <div>
            <p className="section-kicker">02 / WRITING</p>
            <h2>最近文章</h2>
          </div>
          <SiteLink href="/blog" className="text-link">
            全部 {siteData.posts.length} 篇文章 <span aria-hidden="true">↗</span>
          </SiteLink>
        </div>

        <div className="article-list">
          {posts.map((post) => (
            <article key={post.sourceUrl} className="article-row group">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h3>
                    <SiteLink href={post.sourceUrl} external>
                      {post.title}
                    </SiteLink>
                  </h3>
                  <span className="font-mono text-[0.7rem] text-accent">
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

      {/* Act IV — Colophon / Contact */}
      <section data-home-section="contact" className="home-section mx-auto max-w-6xl px-4 pb-24 md:pb-32">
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
