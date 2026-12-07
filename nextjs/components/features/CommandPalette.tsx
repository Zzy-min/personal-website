"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";

interface CommandItem {
  label: string;
  group: string;
  href: string;
  external?: boolean;
  keywords?: string;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const allItems = useMemo<CommandItem[]>(() => {
    const pages: CommandItem[] = [
      { label: "首页", group: "页面", href: "/" },
      { label: "全部项目", group: "页面", href: "/projects" },
      { label: "技术博客", group: "页面", href: "/blog" },
      { label: "近况 / Now", group: "页面", href: "/now" },
      { label: "成长时间线", group: "页面", href: "/timeline" },
      { label: "关于我", group: "页面", href: "/about" },
      { label: "在线简历与 PDF 下载", group: "页面", href: "/resume" },
    ];
    const projects: CommandItem[] = siteData.projects
      .filter((p) => p.featured && p.slug)
      .map((p) => ({
        label: p.title,
        group: "精选项目",
        href: `/projects/${p.slug}`,
        keywords: `${p.summary} ${p.stack.join(" ")}`,
      }));
    const essays: CommandItem[] = siteData.posts
      .filter((p) => Boolean(p.slug))
      .map((p) => ({
        label: p.title,
        group: "站内全文",
        href: `/blog/${p.slug}`,
        keywords: `${p.summary} ${p.tags.join(" ")}`,
      }));
    return [...pages, ...projects, ...essays];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          (item.keywords ?? "").toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="快捷搜索"
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 font-mono text-xs font-semibold text-muted transition-colors hover:border-line-dark hover:text-text"
      >
        <Search size={14} aria-hidden="true" />
        <span className="hidden sm:inline">⌘K</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="站内快捷检索"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-line-dark bg-surface shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search size={16} className="text-muted" aria-hidden="true" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索项目、站内文章或页面（例如：Qling、codex-router、Now）..."
                className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭快捷搜索"
                className="rounded p-1 text-muted hover:text-text"
              >
                <X size={16} />
              </button>
            </div>
            <ul className="max-h-80 divide-y divide-line overflow-y-auto">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <li key={`${item.group}-${item.href}`}>
                    <SiteLink
                      href={item.href}
                      external={item.external}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors hover:bg-surface-muted"
                    >
                      <span className="font-medium text-text">{item.label}</span>
                      <span className="font-mono text-xs text-muted">{item.group}</span>
                    </SiteLink>
                  </li>
                ))
              ) : (
                <li className="px-4 py-6 text-center text-sm text-muted">未找到匹配结果</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
