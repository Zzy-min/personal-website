import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SiteLink } from "@/components/ui/SiteLink";
import { CopyCodeEnhancer } from "@/components/features/CopyCodeEnhancer";
import { onsitePosts } from "@/lib/content/posts";
import { renderMarkdownArticle } from "@/lib/content/render-markdown";
import { siteData } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return onsitePosts.filter((post) => post.slug).map((post) => ({ slug: post.slug! }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = onsitePosts.find((item) => item.slug === slug);
  return post ? createPageMetadata(post.title, post.summary, `/blog/${slug}`) : {};
}

export default async function SummaryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = onsitePosts.findIndex((item) => item.slug === slug);
  const post = index >= 0 ? onsitePosts[index] : undefined;
  if (!post) notFound();

  const prevPost = index > 0 ? onsitePosts[index - 1] : null;
  const nextPost = index < onsitePosts.length - 1 ? onsitePosts[index + 1] : null;
  const projects = siteData.projects.filter((project) => post.relatedProjectSlugs?.includes(project.slug ?? ""));
  const rendered = await renderMarkdownArticle(slug);

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mb-6">
        <SiteLink href="/blog" className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-text">
          ← 返回全部文章
        </SiteLink>
      </div>

      <header className="max-w-3xl border-b border-line pb-8">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
        <h1 className="mt-5 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.18] tracking-tight text-text">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">{post.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs font-semibold text-muted">
          <time dateTime={post.publishedAt}>发布于 {formatDate(post.publishedAt)}</time>
          <span>·</span>
          <span>站内全文 · 约 {post.readingMinutes ?? 3} 分钟阅读</span>
        </div>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,44rem)_15rem] lg:items-start">
        <div className="min-w-0">
          {rendered.html ? (
            <>
              <div
                className="prose-article"
                dangerouslySetInnerHTML={{ __html: rendered.html }}
              />
              <CopyCodeEnhancer />
            </>
          ) : (
            post.sections?.map((section) => (
              <section className="mb-10" key={section.heading}>
                <h2 className="text-2xl font-bold tracking-tight text-text">{section.heading}</h2>
                <p className="mt-3 text-base leading-8 text-muted">{section.body}</p>
              </section>
            ))
          )}

          {post.takeaways && post.takeaways.length > 0 && (
            <section className="mt-12 border-y border-line py-8">
              <h2 className="text-2xl font-bold tracking-tight text-text">关键收获</h2>
              <ul className="mt-5 space-y-3.5">
                {post.takeaways.map((takeaway) => (
                  <li className="flex gap-3.5 text-base font-medium leading-7 text-text" key={takeaway}>
                    <span className="font-mono text-[#285943]">—</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {projects.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-bold tracking-tight text-text">关联项目</h2>
              <div className="mt-4 flex flex-wrap gap-4">
                {projects.map((project) => (
                  <SiteLink
                    className="border-b border-line-dark pb-1 font-semibold text-text transition-colors hover:border-[#285943] hover:text-[#285943]"
                    href={`/projects/${project.slug}`}
                    key={project.slug}
                  >
                    {project.title} ↗
                  </SiteLink>
                ))}
              </div>
            </section>
          )}

          {(prevPost || nextPost) && (
            <nav aria-label="相邻文章" className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {prevPost ? (
                <SiteLink
                  href={`/blog/${prevPost.slug}`}
                  className="group border-t border-line-dark pt-3 transition-colors hover:border-[#285943]"
                >
                  <div className="font-mono text-xs text-muted">← 上一篇</div>
                  <div className="mt-1 font-semibold text-text group-hover:text-[#285943]">{prevPost.title}</div>
                </SiteLink>
              ) : <div />}
              {nextPost ? (
                <SiteLink
                  href={`/blog/${nextPost.slug}`}
                  className="group border-t border-line-dark pt-3 text-right transition-colors hover:border-[#285943]"
                >
                  <div className="font-mono text-xs text-muted">下一篇 →</div>
                  <div className="mt-1 font-semibold text-text group-hover:text-[#285943]">{nextPost.title}</div>
                </SiteLink>
              ) : <div />}
            </nav>
          )}

          <footer className="mt-10 flex flex-wrap gap-3 border-t border-line pt-8">
            <Button href={post.sourceUrl} external>查看原始来源</Button>
            <Button href="/blog" variant="secondary">返回文章列表</Button>
          </footer>
        </div>

        {rendered.toc.length > 0 && (
          <aside className="hidden lg:sticky lg:top-24 lg:block border-l border-line pl-5" aria-label="文章目录">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted">目录大纲</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {rendered.toc.map((item) => (
                <li key={item.id} className={item.level === 3 ? "pl-3 text-xs" : ""}>
                  <a
                    href={`#${item.id}`}
                    className="block leading-snug text-muted transition-colors hover:text-[#285943]"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </article>
  );
}
