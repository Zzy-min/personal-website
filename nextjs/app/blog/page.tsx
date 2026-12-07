"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { siteData } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { SiteLink } from "@/components/ui/SiteLink";
import { formatDate, sortByDateDesc } from "@/lib/utils";

export default function BlogPage() {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const featuredPosts = useMemo(
    () => sortByDateDesc(siteData.posts.filter((post) => post.featured), "publishedAt").slice(0, 3),
    []
  );

  const uniqueTags = useMemo(() => {
    const tags = new Set<string>();
    siteData.posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, []);

  const filteredPosts = useMemo(() => {
    let posts = sortByDateDesc(siteData.posts, "publishedAt");

    if (filter !== "all") {
      posts = posts.filter((post) => post.tags.includes(filter));
    }

    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (tokens.length > 0) {
      posts = posts.filter((post) => {
        const haystack = [
          post.title,
          post.summary,
          post.featuredReason ?? "",
          post.tags.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((token) => haystack.includes(token));
      });
    }

    return posts;
  }, [filter, searchQuery]);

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
          <div className="flex flex-wrap items-center gap-3">
            <Badge>技术写作 · CSDN 原创索引</Badge>
            <SiteLink
              href={siteData.site.blog}
              external
              className="font-mono text-xs font-semibold text-[#285943] hover:underline underline-offset-4"
            >
              CSDN 博客主页 ↗
            </SiteLink>
          </div>
          <h1>写作是我复盘和表达技术理解的方式</h1>
          <p>
            全部 {siteData.posts.length} 篇文章均原文发布于 CSDN 个人博客，站内提供按年份分组、标签筛选与多关键词检索的真实目录索引，点击任意条目直达原文。
          </p>
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted">
              精选文章
            </h2>
            <span className="font-mono text-xs text-muted">点击直达 CSDN 原文</span>
          </div>
          <div className="divide-y divide-line border-b border-line">
            {featuredPosts.map((post) => (
              <article
                key={post.sourceUrl}
                className="group grid gap-3 py-5 md:grid-cols-[8.5rem_minmax(0,1fr)_auto] md:items-start md:gap-6"
              >
                <div className="font-mono text-xs text-muted pt-1">
                  {formatDate(post.publishedAt)}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold leading-snug text-text group-hover:text-[#285943]">
                      <SiteLink href={post.sourceUrl} external>
                        {post.title}
                      </SiteLink>
                    </h3>
                    <span className="rounded-full border border-emerald-900/20 bg-[#eef5f0] px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-[#285943]">
                      CSDN ↗
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{post.summary}</p>
                  {post.featuredReason && (
                    <p className="mt-2 border-l-2 border-[#285943]/45 pl-3 text-xs leading-relaxed text-muted">
                      {post.featuredReason}
                    </p>
                  )}
                </div>
                <div className="flex items-center md:pt-1">
                  <SiteLink href={post.sourceUrl} external className="text-link font-mono text-xs">
                    阅读原文 <span aria-hidden="true">↗</span>
                  </SiteLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl md:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Badge variant="outline">全部文章</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-text md:text-4xl">
              写作索引（{filteredPosts.length} / {siteData.posts.length} 篇）
            </h2>
          </div>
        </div>

        <div className="relative mt-7">
          <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} strokeWidth={2} />
          <input
            type="text"
            placeholder="搜索文章（支持空格分隔多关键词，如：Java 线程、MySQL 约束）..."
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
                <div className="mb-1 flex items-baseline justify-between border-b-2 border-text pb-2">
                  <h3 className="font-mono text-lg font-bold text-text">{year}</h3>
                  <span className="font-mono text-xs text-muted">{yearPosts.length} 篇</span>
                </div>
                <div className="divide-y divide-line">
                  {yearPosts.map((post) => (
                    <article
                      key={post.sourceUrl}
                      className="group flex flex-col justify-between gap-2 py-3.5 transition-colors md:flex-row md:items-center"
                    >
                      <div className="min-w-0 flex-1 pr-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-semibold text-text group-hover:text-[#285943]">
                            <SiteLink href={post.sourceUrl} external>
                              {post.title}
                            </SiteLink>
                          </h4>
                          {post.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-[0.68rem] text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-shrink-0 items-center gap-4">
                        <span className="font-mono text-xs text-muted">{formatDate(post.publishedAt)}</span>
                        <SiteLink
                          href={post.sourceUrl}
                          external
                          className="font-mono text-xs font-semibold text-[#285943] hover:underline underline-offset-4"
                        >
                          CSDN ↗
                        </SiteLink>
                      </div>
                    </article>
                  ))}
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
