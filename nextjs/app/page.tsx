import { Hero } from "@/components/features/Hero";
import { ContactActions } from "@/components/features/ContactActions";
import { ProjectVisualStage, type VisualSlide } from "@/components/features/ProjectVisualStage";
import { onsitePosts } from "@/lib/content/posts";
import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";
import { formatDate, sortByDateDesc } from "@/lib/utils";

export default function HomePage() {
  const featuredProjects = siteData.projects
    .filter((project) => project.featured)
    .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99));
  const spotlightProjects = featuredProjects.slice(0, 3);
  const matrixProjects = featuredProjects.slice(3, 6);
  const posts = sortByDateDesc(onsitePosts, "publishedAt").slice(0, 3);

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

        <div className="project-list">
          {spotlightProjects.map((project, index) => {
            const slides: VisualSlide[] = [];
            if (project.architecture) {
              slides.push({
                label: "架构链路",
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
                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                  <div>
                    <ProjectVisualStage slides={slides} />
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#285943]">
                          {String(index + 1).padStart(2, "0")} · {project.tier ?? "核心项目"}
                        </span>
                        <span className="project-status">{project.status}</span>
                      </div>

                      <h3 className="mt-2.5 text-2xl font-bold text-text transition-colors group-hover:text-[#285943] md:text-3xl">
                        {project.title}
                      </h3>

                      {project.deliverables && project.deliverables.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.title} 交付证据`}>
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

                      <p className="mt-3.5 text-sm leading-relaxed text-muted md:text-base">{project.summary}</p>

                      {project.highlights[0] && (
                        <p className="mt-3 border-l-2 border-[#285943]/40 pl-3 text-sm leading-relaxed text-text">
                          {project.highlights[0]}
                        </p>
                      )}

                      <ul className="tag-list" aria-label={`${project.title} 技术标签`}>
                        {project.stack.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-line pt-4 text-sm font-semibold text-text">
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

        {matrixProjects.length > 0 && (
          <div className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted">
                04 — 06 / 线上生产系统与多端工程实践
              </p>
              <span className="font-mono text-xs text-muted">点击查看完整架构与验收证据</span>
            </div>
            <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-3">
              {matrixProjects.map((project, idx) => (
                <article key={project.title} className="group flex flex-col justify-between border-t-2 border-line pt-4 transition-colors hover:border-[#285943]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#285943]">{String(idx + 4).padStart(2, "0")}</span>
                      <span className="font-mono text-[0.7rem] text-muted">{project.status}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-text group-hover:text-[#285943]">{project.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                    <ul className="tag-list mt-3" aria-label={`${project.title} 技术标签`}>
                      {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-3 text-xs font-semibold text-text">
                    <SiteLink href={`/projects/${project.slug}`} className="hover:text-[#285943]">查看案例</SiteLink>
                    <SiteLink href={project.githubUrl} external className="hover:text-[#285943]">源码</SiteLink>
                    <SiteLink href={project.demoUrl} external className="hover:text-[#285943]">项目链接</SiteLink>
                  </div>
                </article>
              ))}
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
          <SiteLink href="/blog" className="text-link">全部文章 <span aria-hidden="true">↗</span></SiteLink>
        </div>

        <div className="article-list">
          {posts.map((post) => (
            <article key={post.title} className="article-row group">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3>
                    <SiteLink href={`/blog/${post.slug}`}>
                      {post.title}
                    </SiteLink>
                  </h3>
                  <span className="rounded-full border border-emerald-900/20 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-[#285943]">
                    站内全文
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
