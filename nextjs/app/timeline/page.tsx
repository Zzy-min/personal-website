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
      <section className="mx-auto max-w-7xl">
        <div className="page-intro">
          <Badge>我的时间线</Badge>
          <h1>我的学习与开发记录</h1>
          <p>
            把当前聚焦主线与每个阶段完成的项目、文章和学习节点串联起来，所有里程碑均附带可复查的公开提交或文章记录。
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {timeline.map((item) => (
            <article
              key={`${item.date}-${item.title}`}
              className={`content-card grid gap-6 p-6 md:grid-cols-[190px_1fr] md:p-8 ${
                item.isCurrent ? "border-l-4 border-l-[#285943] bg-[#eef5f0]/30" : ""
              }`}
            >
              <div className="border-b border-line pb-4 md:border-b-0 md:border-r md:border-line md:pb-0 md:pr-6">
                <div className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                  {formatDate(item.date)}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/25 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#285943]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                      进行中 · 2026.12
                    </span>
                  ) : (
                    <Badge variant="outline">{typeLabels[item.type]}</Badge>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-text">{item.title}</h2>
                <div className="mt-3 font-mono text-[0.72rem] font-bold uppercase tracking-[0.16em] text-muted">
                  阶段意义
                </div>
                <p className="mt-2.5 leading-relaxed text-muted">{item.description}</p>
                {item.evidence ? (
                  <div className="mt-5 rounded-button border border-line bg-surface-muted p-4">
                    <div className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted">
                      相关记录
                    </div>
                    {item.sourceUrl ? (
                      <SiteLink
                        href={item.sourceUrl}
                        external
                        className="mt-1.5 inline-flex min-h-11 items-center text-sm font-semibold text-text underline decoration-1 underline-offset-4 hover:text-[#285943]"
                      >
                        {item.evidence} ↗
                      </SiteLink>
                    ) : (
                      <p className="mt-1.5 text-sm font-semibold text-text">{item.evidence}</p>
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
