import { Hero } from "@/components/features/Hero";
import { ContactActions } from "@/components/features/ContactActions";
import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";
import { formatDate, sortByDateDesc } from "@/lib/utils";

const priorityTiers = [
  {
    code: "TIER 01",
    label: "核心代表作",
    items: "Voling 日记 · 轻灵 Qling",
  },
  {
    code: "TIER 02",
    label: "重点参与开源维护",
    items: "codex-router (3.9k+★ / 8 PRs) · antigravity-oauth",
  },
  {
    code: "TIER 03",
    label: "线上系统与多端工程",
    items: "轻·棋局 XiangqiArena · Qling 出海智察 · StudyLoop",
  },
];

export default function HomePage() {
  const featuredProjects = siteData.projects
    .filter((project) => project.featured)
    .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99));
  const spotlightProjects = featuredProjects.slice(0, 3);
  const matrixProjects = featuredProjects.slice(3, 6);
  const posts = sortByDateDesc(siteData.posts, "publishedAt").slice(0, 3);

  return (
    <div className="min-h-screen">
      <Hero />

      <section data-home-section="projects" className="home-section mx-auto max-w-7xl px-4">
        <div className="section-heading">
          <div>
            <p className="section-kicker">01 / PROJECTS</p>
            <h2>精选项目</h2>
          </div>
          <SiteLink href="/projects" className="text-link">全部项目 <span aria-hidden="true">↗</span></SiteLink>
        </div>

        <div
          className="mb-8 grid gap-3 rounded-2xl border border-line bg-white/85 p-4 shadow-subtle md:grid-cols-3 md:p-5"
          aria-label="项目优先级结构"
        >
          {priorityTiers.map((tier) => (
            <div
              key={tier.code}
              className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-[#fafaf8] px-4 py-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.18em] text-[#285943]">
                  {tier.code}
                </span>
                <span className="rounded-full border border-emerald-900/15 bg-[#eef5f0] px-2.5 py-0.5 text-xs font-semibold text-[#285943]">
                  {tier.label}
                </span>
              </div>
              <p className="mt-2 font-sans text-sm font-semibold text-zinc-900">{tier.items}</p>
            </div>
          ))}
        </div>

        <div className="project-list space-y-5">
          {spotlightProjects.map((project, index) => {
            const previewSrc = project.architecture?.image ?? project.screenshots?.[0]?.src;
            const previewAlt = project.architecture?.alt ?? project.screenshots?.[0]?.alt ?? `${project.title} 架构与验证预览`;

            return (
              <article key={project.title} className="project-row group">
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                <div className="project-body">
                  {previewSrc && (
                    <div className="mb-6 overflow-hidden rounded-xl border border-line bg-[#f4f1e8]/60 shadow-subtle transition-all duration-300 group-hover:border-zinc-400 group-hover:shadow-card">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={previewAlt}
                        className="aspect-[16/7] w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                        src={previewSrc}
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="group-hover:text-[#285943] transition-colors duration-200">{project.title}</h3>
                      {project.tier && (
                        <span className="rounded-full border border-emerald-900/20 bg-[#eef5f0] px-3 py-0.5 font-mono text-xs font-semibold text-[#285943]">
                          {project.tier}
                        </span>
                      )}
                    </div>
                    <span className="project-status">{project.status}</span>
                  </div>

                  {project.deliverables && project.deliverables.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.title} 交付证据`}>
                      {project.deliverables.map((badge) => (
                        <li
                          key={badge}
                          className="rounded-md border border-amber-900/20 bg-[#fbf7f0] px-2.5 py-0.5 font-mono text-xs font-medium text-[#7c5826]"
                        >
                          {badge}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-3 text-base leading-relaxed text-zinc-700">{project.summary}</p>
                  {project.highlights[0] && (
                    <p className="mt-2 rounded-lg border border-zinc-200/80 bg-[#fafaf8] px-3.5 py-2 text-sm text-zinc-800">
                      <strong className="font-mono text-xs uppercase tracking-wider text-[#285943] mr-2">核心交付</strong>
                      {project.highlights[0]}
                    </p>
                  )}
                  <ul className="tag-list" aria-label={`${project.title} 技术标签`}>
                    {project.stack.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="project-actions">
                  <SiteLink href={`/projects/${project.slug}`}>查看案例</SiteLink>
                  <SiteLink href={project.githubUrl} external>源码</SiteLink>
                  <SiteLink href={project.demoUrl} external>项目链接</SiteLink>
                </div>
              </article>
            );
          })}
        </div>

        {matrixProjects.length > 0 && (
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between px-1">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                04 — 06 / 线上生产系统与跨端工程实践
              </p>
              <span className="font-mono text-xs text-zinc-500">点击案例查看完整架构与验收证据</span>
            </div>
            <div className="space-y-3.5">
              {matrixProjects.map((project, idx) => (
                <article
                  key={project.title}
                  className="project-row group py-5 md:py-6"
                >
                  <span className="project-index">{String(idx + 4).padStart(2, "0")}</span>
                  <div className="project-body">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl md:text-2xl group-hover:text-[#285943] transition-colors duration-200">
                          {project.title}
                        </h3>
                        {project.tier && (
                          <span className="rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-zinc-700">
                            {project.tier}
                          </span>
                        )}
                      </div>
                      <span className="project-status">{project.status}</span>
                    </div>
                    <p className="mt-2 text-sm md:text-base">{project.summary}</p>
                    <p className="mt-1.5 text-sm"><strong className="text-text font-semibold">我的职责：</strong>{project.role}</p>
                    <ul className="tag-list mt-3" aria-label={`${project.title} 技术标签`}>
                      {project.stack.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="project-actions">
                    <SiteLink href={`/projects/${project.slug}`}>查看案例</SiteLink>
                    <SiteLink href={project.githubUrl} external>源码</SiteLink>
                    <SiteLink href={project.demoUrl} external>项目链接</SiteLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <section data-home-section="writing" className="home-section mx-auto max-w-7xl px-4">
        <div className="section-heading">
          <div>
            <p className="section-kicker">02 / WRITING</p>
            <h2>最近文章</h2>
          </div>
          <SiteLink href="/blog" className="text-link">全部文章 <span aria-hidden="true">↗</span></SiteLink>
        </div>

        <div className="article-list space-y-2">
          {posts.map((post) => {
            const href = post.slug ? `/blog/${post.slug}` : post.sourceUrl;
            const isExternal = !post.slug;
            return (
              <article key={post.title} className="article-row group">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3>
                      <SiteLink href={href} external={isExternal}>
                        {post.title}
                      </SiteLink>
                    </h3>
                    {post.slug && (
                      <span className="rounded-full border border-emerald-900/20 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#285943]">
                        站内全文
                      </span>
                    )}
                  </div>
                  <p>{post.summary}</p>
                </div>
                <span className="article-arrow" aria-hidden="true">↗</span>
              </article>
            );
          })}
        </div>
      </section>

      <section data-home-section="contact" className="home-section mx-auto max-w-7xl px-4 pb-24 md:pb-32">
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
