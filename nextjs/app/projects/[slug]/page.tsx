/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SiteLink } from "@/components/ui/SiteLink";
import { siteData } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return siteData.projects.filter((project) => project.slug).map((project) => ({ slug: project.slug! }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = siteData.projects.find((item) => item.slug === slug);
  if (!project) return {};
  return createPageMetadata(project.title, project.summary, `/projects/${slug}`);
}

export default async function ProjectCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const orderedCases = siteData.projects
    .filter((item) => item.slug)
    .sort((left, right) => (left.featuredOrder ?? 99) - (right.featuredOrder ?? 99));
  const currentIndex = orderedCases.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? orderedCases[currentIndex] : siteData.projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const prevProject = currentIndex > 0 ? orderedCases[currentIndex - 1] : null;
  const nextProject = currentIndex >= 0 && currentIndex < orderedCases.length - 1 ? orderedCases[currentIndex + 1] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${siteData.site.domain}/projects/${slug}/`,
    creator: { "@type": "Person", name: siteData.profile.name },
    dateModified: project.updatedAt,
    codeRepository: project.githubUrl,
  };

  let sectionCounter = 0;
  const nextSectionIndex = () => String(++sectionCounter).padStart(2, "0");

  return (
    <article className="mx-auto min-h-screen max-w-6xl px-4 py-14 md:py-20">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} type="application/ld+json" />
      <header className="case-masthead">
        <div className="mb-6">
          <SiteLink
            href="/projects"
            className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
          >
            ← 返回全部项目
          </SiteLink>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {project.tier && (
            <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
              {project.tier}
            </span>
          )}
          <Badge>{project.status}</Badge>
          <span className="font-mono text-xs text-muted-light tabular-num">最近更新 {project.updatedAt}</span>
        </div>
        <h1 className="mt-5 max-w-5xl font-serif text-[clamp(2.4rem,1.4rem+3.6vw,4.8rem)] font-bold leading-[1.06] tracking-tight text-text">
          {project.title}
        </h1>
        {project.deliverables && project.deliverables.length > 0 && (
          <p
            className="mt-4 font-mono text-xs text-accent"
            aria-label={`${project.title} 关键交付物`}
          >
            {project.deliverables.join("  ·  ")}
          </p>
        )}
        <p className="mt-6 max-w-[64ch] text-lg leading-8 text-muted md:text-xl">{project.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Button href={project.demoUrl} external>打开项目</Button>
          <Button href={project.githubUrl} external variant="secondary">查看源码</Button>
        </div>
      </header>

      <CaseSection index={nextSectionIndex()} label="项目概览与状态">
        <p className="max-w-[66ch] text-lg font-medium leading-8 text-text">{project.outcome}</p>
      </CaseSection>
      <CaseSection index={nextSectionIndex()} label="要解决的问题">
        <p className="max-w-[66ch] text-lg leading-8 text-muted">{project.problem}</p>
      </CaseSection>
      <CaseSection index={nextSectionIndex()} label="我的职责">
        <p className="max-w-[66ch] text-lg font-semibold leading-8 text-text">{project.role}</p>
        <ul className="case-list mt-6">
          {project.contributions?.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong className="font-medium">{item}</strong>
            </li>
          ))}
        </ul>
      </CaseSection>
      <CaseSection index={nextSectionIndex()} label="AI 参与边界">
        <div className="grid gap-8 md:grid-cols-2">
          <Boundary title="AI 辅助" items={project.aiContribution?.assisted ?? []} />
          <Boundary title="由我负责" items={project.aiContribution?.owned ?? []} />
        </div>
      </CaseSection>
      {project.architecture && (
        <CaseSection index={nextSectionIndex()} label="系统架构">
          <figure className="overflow-hidden rounded-lg border border-line bg-mat p-4 md:p-6">
            <img alt={project.architecture.alt} className="w-full rounded" src={project.architecture.image} />
            <figcaption className="mt-4 border-t border-line pt-3 text-sm leading-6 text-muted">
              {project.architecture.description}
            </figcaption>
          </figure>
        </CaseSection>
      )}
      <CaseSection index={nextSectionIndex()} label="关键实现">
        <ul className="case-list">
          {project.highlights.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong className="font-medium">{item}</strong>
            </li>
          ))}
        </ul>
      </CaseSection>
      {!!project.challenges?.length && (
        <CaseSection index={nextSectionIndex()} label="一次真实问题与修复">
          {project.challenges?.map((challenge) => (
            <div className="challenge-flow" key={challenge.problem}>
              {[
                ["问题", challenge.problem],
                ["排查", challenge.investigation],
                ["修复", challenge.fix],
                ["结果", challenge.result],
              ].map(([label, text]) => (
                <div key={label}>
                  <span>{label}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          ))}
        </CaseSection>
      )}
      <CaseSection index={nextSectionIndex()} label="验证证据">
        <div className="divide-y divide-line border-y border-line">
          {project.verification?.map((evidence) => (
            <a
              className="group grid gap-2 py-5 transition-colors hover:text-accent md:grid-cols-[11rem_1fr_auto]"
              href={evidence.url}
              key={evidence.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <strong className="font-medium text-text group-hover:text-accent">{evidence.label}</strong>
              <span className="text-muted">{evidence.description}</span>
              <span aria-hidden className="font-mono text-muted-light group-hover:text-accent">↗</span>
            </a>
          ))}
        </div>
      </CaseSection>
      {!!project.screenshots?.length && (
        <CaseSection index={nextSectionIndex()} label="截图与运行记录">
          <div className="grid gap-8 md:grid-cols-2">
            {project.screenshots?.map((shot) => (
              <figure className="overflow-hidden rounded-lg border border-line bg-surface" key={shot.src}>
                <div className="bg-mat p-3">
                  <img alt={shot.alt} className="h-auto w-full rounded" src={shot.src} />
                </div>
                <figcaption className="flex items-center justify-between border-t border-line p-4 text-sm leading-6 text-muted">
                  <Badge variant="outline">{shot.type}</Badge>
                  <span className="ml-3 text-right font-medium text-text">{shot.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </CaseSection>
      )}
      <CaseSection index={nextSectionIndex()} label="继续验证">
        <div className="flex flex-wrap gap-3.5">
          <Button href={project.githubUrl} external>查看源码</Button>
          <Button href={project.demoUrl} external variant="secondary">打开项目</Button>
          <Button href="/resume" variant="secondary">查看简历</Button>
        </div>
        {(prevProject || nextProject) && (
          <nav aria-label="相邻案例导航" className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            {prevProject ? (
              <SiteLink
                href={`/projects/${prevProject.slug}`}
                className="group py-2 transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-muted-light">← 上一个案例</div>
                <div className="mt-1.5 font-serif text-lg font-bold text-text transition-colors group-hover:text-accent">
                  {prevProject.title}
                </div>
              </SiteLink>
            ) : <div />}
            {nextProject ? (
              <SiteLink
                href={`/projects/${nextProject.slug}`}
                className="group py-2 text-right transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-muted-light">下一个案例 →</div>
                <div className="mt-1.5 font-serif text-lg font-bold text-text transition-colors group-hover:text-accent">
                  {nextProject.title}
                </div>
              </SiteLink>
            ) : <div />}
          </nav>
        )}
      </CaseSection>
    </article>
  );
}

function CaseSection({ children, index, label }: { children: React.ReactNode; index: string; label: string }) {
  return (
    <section className="case-section">
      <div className="case-label">{index} / {label}</div>
      <div>
        <h2 className="mb-6 font-serif text-3xl font-bold tracking-tight text-text">{label}</h2>
        {children}
      </div>
    </section>
  );
}

function Boundary({ items, title }: { items: string[]; title: string }) {
  return (
    <div className="border-t border-line pt-5">
      <h3 className="font-serif text-2xl font-bold text-text">{title}</h3>
      <ul className="mt-4 space-y-3 text-muted">
        {items.map((item) => (
          <li className="flex gap-3 text-sm leading-relaxed" key={item}>
            <span className="text-accent">—</span>
            <span className="text-text">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
