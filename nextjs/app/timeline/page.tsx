import { siteData } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { SiteLink } from "@/components/ui/SiteLink";
import { formatDate, sortByDateDesc } from "@/lib/utils";

const typeLabels: Record<(typeof siteData.timeline)[number]["type"], string> = {
  blog: "内容输出",
  learning: "学习推进",
  project: "项目实战",
  website: "站点迭代",
};

export default function TimelinePage() {
  const timeline = sortByDateDesc(siteData.timeline, "date");

  return (
    <div className="page-shell">
      <section className="mx-auto max-w-6xl">
        <div className="page-intro">
          <Badge>我的时间线</Badge>
          <h1>我的学习与开发记录</h1>
          <p>
            把当前聚焦主线与每个阶段完成的项目、文章和学习节点串联起来，所有里程碑均附带可复查的公开提交或文章记录。
          </p>
        </div>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {timeline.map((item) => (
            <article
              key={`${item.date}-${item.title}`}
              className={`grid gap-5 py-8 md:grid-cols-[190px_1fr] md:gap-10 md:py-10 ${
                item.isCurrent ? "border-l-2 border-l-accent pl-5 md:pl-7 bg-surface pr-4" : ""
              }`}
            >
              <div>
                <div className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-light tabular-num">
                  {formatDate(item.date)}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-seal" aria-hidden="true" />
                      进行中 · 2026.12
                    </span>
                  ) : (
                    <Badge variant="outline">{typeLabels[item.type]}</Badge>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-xl font-bold tracking-tight text-text md:text-2xl">
                  {item.title}
                </h2>
                <div className="mt-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted-light">
                  阶段意义
                </div>
                <p className="mt-2 max-w-[66ch] leading-relaxed text-muted">{item.description}</p>
                {item.evidence ? (
                  <div className="mt-5 border-t border-line pt-4">
                    <div className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted-light">
                      相关记录
                    </div>
                    {item.sourceUrl ? (
                      <SiteLink
                        href={item.sourceUrl}
                        external
                        className="mt-1 inline-flex min-h-9 items-center text-sm font-medium text-text underline decoration-line-dark underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {item.evidence} ↗
                      </SiteLink>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-text">{item.evidence}</p>
                    )}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
