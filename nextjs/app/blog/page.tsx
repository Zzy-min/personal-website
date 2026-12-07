"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { siteData } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { SiteLink } from "@/components/ui/SiteLink";
import { formatDate, sortByDateDesc } from "@/lib/utils";

type ArchiveTab = "onsite" | "csdn" | "all";

export default function BlogPage() {
  const [tab, setTab] = useState<ArchiveTab>("onsite");
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const featuredPosts = useMemo(
    () => sortByDateDesc(siteData.posts.filter((post) => post.featured), "publishedAt").slice(0, 3),
    []
  );

  const onsiteCount = useMemo(
    () => siteData.posts.filter((post) => Boolean(post.slug)).length,
    []
  );
  const csdnCount = useMemo(
    () => siteData.posts.filter((post) => !post.slug).length,
    []
  );

  const uniqueTags = useMemo(() => {
    const tags = new Set<string>();
    siteData.posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, []);

  const isFiltering = Boolean(searchQuery.trim()) || filter !== "all";

  const filteredPosts = useMemo(() => {
    let posts = sortByDateDesc(siteData.posts, "publishedAt");

    if (!isFiltering) {
      if (tab === "onsite") posts = posts.filter((post) => Boolean(post.slug));
      else if (tab === "csdn") posts = posts.filter((post) => !post.slug);
    }

    if (filter !== "all") {
      posts = posts.filter((post) => post.tags.includes(filter));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.summary.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          post.takeaways?.some((item) => item.toLowerCase().includes(query))
      );
    }

    return posts;
  }, [tab, filter, searchQuery, isFiltering]);

  const groupedByYear = useMemo(() => {
    const groups = new Map<string, typeof filteredPosts>();
    for (const post of filteredPosts) {
      const year = post.publishedAt.slice(0, 4);
      const list = groups.get(year) ?? [];
      list.push(post);
      groups.set(year, list);
    }
    return Array.from(groups.entries());
  }, [filteredPosts]);

  return (
    <div className="page-shell">
      <section className="mx-auto max-w-6xl">
        <div className="page-intro">
          <Badge>精选文章</Badge>
          <h1>写作是我复盘和表达技术理解的方式</h1>
          <p>
            已将代表项目实战与核心 CSDN 专题迁移为站内全文（支持代码高亮与目录大纲）；其余早期基础笔记保留在 CSDN 归档分区。
          </p>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <article
              key={post.title}
              className="flex flex-col justify-between border-t-2 border-text pt-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#285943]">
                    {post.tags.slice(0, 2).join(" · ")}
                  </span>
                  <span className="font-mono text-xs text-muted">{formatDate(post.publishedAt)}</span>
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-text">
                  <SiteLink
                    href={post.slug ? `/blog/${post.slug}` : post.sourceUrl}
                    external={!post.slug}
                    className="hover:text-[#285943] transition-colors"
                  >
                    {post.title}
                  </SiteLink>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{post.summary}</p>
                {post.featuredReason && (
                  <p className="mt-3 border-l-2 border-[#285943]/50 pl-3 text-xs leading-relaxed text-muted">
                    {post.featuredReason}
                  </p>
                )}
              </div>
              <div className="mt-5">
                <SiteLink
                  href={post.slug ? `/blog/${post.slug}` : post.sourceUrl}
                  external={!post.slug}
                  className="text-link"
                >
                  {post.slug ? "阅读全文" : "阅读原文"} <span aria-hidden="true">↗</span>
                </SiteLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl md:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Badge variant="outline">全部文章</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-text md:text-4xl">继续查看完整写作档案</h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="文章来源分类">
            <button
              type="button"
              role="tab"
              aria-selected={!isFiltering && tab === "onsite"}
              onClick={() => {
                setTab("onsite");
                setFilter("all");
                setSearchQuery("");
              }}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                !isFiltering && tab === "onsite"
                  ? "border-[#285943] bg-[#eef5f0] text-[#285943]"
                  : "border-line bg-surface text-muted hover:text-text"
              }`}
            >
              站内深度全文 ({onsiteCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isFiltering && tab === "csdn"}
              onClick={() => {
                setTab("csdn");
                setFilter("all");
                setSearchQuery("");
              }}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                !isFiltering && tab === "csdn"
                  ? "border-[#285943] bg-[#eef5f0] text-[#285943]"
                  : "border-line bg-surface text-muted hover:text-text"
              }`}
            >
              早期 CSDN 归档 ({csdnCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isFiltering || tab === "all"}
              onClick={() => setTab("all")}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                isFiltering || tab === "all"
                  ? "border-[#285943] bg-[#eef5f0] text-[#285943]"
                  : "border-line bg-surface text-muted hover:text-text"
              }`}
            >
              全部 ({siteData.posts.length})
            </button>
          </div>
        </div>

        <div className="relative mt-7">
          <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} strokeWidth={2} />
          <input
            type="text"
            placeholder="搜索文章..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="搜索文章"
            className="search-field"
          />
        </div>

        <FilterGroup
          items={uniqueTags}
          activeItem={filter}
          onChange={setFilter}
          moreLabel="更多标签"
          lessLabel="收起标签"
        />

        <div className="mt-10 space-y-10">
          {groupedByYear.length > 0 ? (
            groupedByYear.map(([year, yearPosts]) => (
              <div key={year}>
                <div className="mb-2 flex items-baseline justify-between border-b-2 border-text pb-2">
                  <h3 className="font-mono text-lg font-bold text-text">{year}</h3>
                  <span className="font-mono text-xs text-muted">{yearPosts.length} 篇</span>
                </div>
                <div className="divide-y divide-line">
                  {yearPosts.map((post) => {
                    const href = post.slug ? `/blog/${post.slug}` : post.sourceUrl;
                    const isExternal = !post.slug;
                    return (
                      <article
                        key={post.title}
                        className="group flex flex-col justify-between gap-2 py-4 transition-colors md:flex-row md:items-center"
                      >
                        <div className="min-w-0 flex-1 pr-4">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="text-base font-bold text-text group-hover:text-[#285943] md:text-lg">
                              <SiteLink href={href} external={isExternal}>
                                {post.title}
                              </SiteLink>
                            </h4>
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[0.68rem] font-semibold ${
                                post.slug
                                  ? "border-emerald-900/20 bg-[#eef5f0] text-[#285943]"
                                  : "border-line bg-surface-muted text-muted"
                              }`}
                            >
                              {post.slug ? "站内全文" : "CSDN ↗"}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-sm text-muted">{post.summary}</p>
                        </div>
                        <div className="flex flex-shrink-0 items-center gap-4">
                          <span className="font-mono text-xs text-muted">{formatDate(post.publishedAt)}</span>
                          <SiteLink
                            href={href}
                            external={isExternal}
                            className="font-mono text-xs font-semibold text-text hover:text-[#285943]"
                          >
                            {post.slug ? "阅读全文" : "阅读原文"}
                          </SiteLink>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <article className="border-t border-line py-10 text-center">
              <h3 className="text-2xl font-bold text-text">没有找到相关文章</h3>
              <p className="mt-3 text-muted max-w-md mx-auto">
                可以换一个关键词，或者直接浏览精选文章了解我的主要输出方向。
              </p>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
