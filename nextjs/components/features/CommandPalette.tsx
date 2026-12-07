"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Command } from "cmdk";
import type FuseType from "fuse.js";
import { Check, Copy, Download, FileText, FolderGit2, History, Navigation, Search, SunMoon, X } from "lucide-react";
import { siteData } from "@/lib/data";

type ItemCategory = "动作" | "页面" | "项目" | "博客" | "时间线";

interface PaletteItem {
  id: string;
  label: string;
  subtitle?: string;
  category: ItemCategory;
  badge: string;
  href?: string;
  external?: boolean;
  action?: "copy-gmail" | "copy-qq" | "download-resume" | "toggle-theme";
  tags?: string;
  summary?: string;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const fuseRef = useRef<FuseType<PaletteItem> | null>(null);
  const [fuseReady, setFuseReady] = useState(false);

  const primaryGmail =
    siteData.profile.additionalEmails?.[0] ?? "zzy19812007@gmail.com";
  const secondaryQq = `${siteData.profile.email.user}@${siteData.profile.email.domain}`;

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

  const allItems = useMemo<PaletteItem[]>(() => {
    const quickActions: PaletteItem[] = [
      {
        id: "action-copy-gmail",
        label: `复制 Gmail (${primaryGmail})`,
        subtitle: "一键复制常用联系邮箱",
        category: "动作",
        badge: "复制",
        action: "copy-gmail",
        tags: "email gmail 联系 复制邮箱",
      },
      {
        id: "action-copy-qq",
        label: `复制 QQ 邮箱 (${secondaryQq})`,
        subtitle: "一键复制国内备用邮箱",
        category: "动作",
        badge: "复制",
        action: "copy-qq",
        tags: "email qq 联系 复制邮箱",
      },
      {
        id: "action-download-resume",
        label: "下载 PDF 简历",
        subtitle: "张子阳-AI-Agent开发实习生-20261207.pdf",
        category: "动作",
        badge: "PDF",
        action: "download-resume",
        href: siteData.site.resume,
        tags: "resume pdf 简历 下载",
      },
      {
        id: "action-toggle-theme",
        label: "切换明暗主题 (Paper / Ink)",
        subtitle: "在暖纸白昼与水墨夜间之间切换",
        category: "动作",
        badge: "主题",
        action: "toggle-theme",
        tags: "theme dark light paper ink 主题",
      },
    ];

    const pages: PaletteItem[] = [
      { id: "page-home", label: "首页", category: "页面", badge: "页面", href: "/" },
      { id: "page-projects", label: "全部项目", category: "页面", badge: "页面", href: "/projects" },
      { id: "page-blog", label: "技术博客（CSDN 索引）", category: "页面", badge: "页面", href: "/blog" },
      { id: "page-timeline", label: "成长与开发时间线", category: "页面", badge: "页面", href: "/timeline" },
      { id: "page-about", label: "关于我", category: "页面", badge: "页面", href: "/about" },
      { id: "page-resume", label: "在线简历与 PDF 下载", category: "页面", badge: "页面", href: "/resume" },
    ];

    const projects: PaletteItem[] = siteData.projects.map((p, index) => ({
      id: `project-${p.slug ?? index}`,
      label: p.title,
      subtitle: p.status,
      category: "项目",
      badge: p.slug ? "案例" : "源码 ↗",
      href: p.slug ? `/projects/${p.slug}` : p.githubUrl,
      external: !p.slug,
      tags: `${p.tier ?? ""} ${p.stack.join(" ")}`,
      summary: p.summary,
    }));

    const posts: PaletteItem[] = siteData.posts.map((p) => ({
      id: `post-${p.sourceUrl}`,
      label: p.title,
      subtitle: p.publishedAt,
      category: "博客",
      badge: "CSDN ↗",
      href: p.sourceUrl,
      external: true,
      tags: p.tags.join(" "),
      summary: p.summary,
    }));

    const timelineItems: PaletteItem[] = siteData.timeline.map((item, idx) => ({
      id: `timeline-${item.date}-${idx}`,
      label: item.title,
      subtitle: item.date,
      category: "时间线",
      badge: item.sourceUrl ? "记录 ↗" : "时间线",
      href: item.sourceUrl ?? "/timeline",
      external: Boolean(item.sourceUrl),
      tags: `${item.date} ${item.type}`,
      summary: item.description,
    }));

    return [...quickActions, ...pages, ...projects, ...posts, ...timelineItems];
  }, [primaryGmail, secondaryQq]);

  useEffect(() => {
    if (!open || fuseRef.current) return;
    let cancelled = false;
    import("fuse.js").then(({ default: Fuse }) => {
      if (cancelled) return;
      fuseRef.current = new Fuse(allItems, {
        includeScore: true,
        threshold: 0.36,
        ignoreLocation: true,
        keys: [
          { name: "label", weight: 0.5 },
          { name: "tags", weight: 0.3 },
          { name: "summary", weight: 0.2 },
        ],
      });
      setFuseReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [open, allItems]);

  const displayedItems = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      const actions = allItems.filter((item) => item.category === "动作");
      const pages = allItems.filter((item) => item.category === "页面");
      const featuredProjects = allItems
        .filter((item) => item.category === "项目" && item.badge === "案例")
        .slice(0, 6);
      return [...actions, ...pages, ...featuredProjects];
    }

    const tokens = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
    const exactMatches = allItems.filter((item) => {
      const haystack = `${item.label} ${item.tags ?? ""} ${item.summary ?? ""} ${item.subtitle ?? ""}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });

    if (fuseReady && fuseRef.current) {
      const fuseResults = fuseRef.current.search(trimmed, { limit: 16 }).map((r) => r.item);
      const merged: PaletteItem[] = [];
      const seen = new Set<string>();
      for (const item of [...exactMatches, ...fuseResults]) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        merged.push(item);
        if (merged.length >= 16) break;
      }
      return merged;
    }

    return exactMatches.slice(0, 16);
  }, [allItems, query, fuseReady]);

  const groupedItems = useMemo(() => {
    const order: ItemCategory[] = ["动作", "页面", "项目", "博客", "时间线"];
    return order
      .map((category) => ({
        category,
        items: displayedItems.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [displayedItems]);

  const triggerNotice = (text: string) => {
    setNotice(text);
    window.setTimeout(() => setNotice((curr) => (curr === text ? null : curr)), 1800);
  };

  const executeItem = async (item: PaletteItem) => {
    if (item.action === "copy-gmail" || item.action === "copy-qq") {
      const email = item.action === "copy-gmail" ? primaryGmail : secondaryQq;
      try {
        await navigator.clipboard.writeText(email);
        triggerNotice(`已复制 ${email}`);
      } catch {
        window.location.href = `mailto:${email}`;
        setOpen(false);
      }
      return;
    }

    if (item.action === "toggle-theme") {
      const current = document.documentElement.dataset.theme === "ink" ? "ink" : "paper";
      const next = current === "ink" ? "paper" : "ink";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("qling-theme", next);
      } catch {
        // Ignore storage errors
      }
      triggerNotice(next === "ink" ? "已切换至水墨夜间主题" : "已切换至暖纸白昼主题");
      return;
    }

    if (item.action === "download-resume" && item.href) {
      const link = document.createElement("a");
      link.href = item.href;
      link.download = "张子阳-AI-Agent开发实习生-20261207.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setOpen(false);
      return;
    }

    if (item.href) {
      setOpen(false);
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        window.location.assign(item.href);
      }
    }
  };

  const renderIcon = (item: PaletteItem) => {
    if (item.action === "copy-gmail" || item.action === "copy-qq") return <Copy size={14} className="shrink-0 text-muted" aria-hidden="true" />;
    if (item.action === "download-resume") return <Download size={14} className="shrink-0 text-muted" aria-hidden="true" />;
    if (item.action === "toggle-theme") return <SunMoon size={14} className="shrink-0 text-muted" aria-hidden="true" />;
    if (item.category === "页面") return <Navigation size={14} className="shrink-0 text-muted" aria-hidden="true" />;
    if (item.category === "项目") return <FolderGit2 size={14} className="shrink-0 text-muted" aria-hidden="true" />;
    if (item.category === "时间线") return <History size={14} className="shrink-0 text-muted" aria-hidden="true" />;
    return <FileText size={14} className="shrink-0 text-muted" aria-hidden="true" />;
  };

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
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-16 backdrop-blur-sm md:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="全站快捷命令与搜索"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-line-dark bg-surface shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="全站快捷命令与搜索" shouldFilter={false} loop>
              <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <Search size={16} className="shrink-0 text-muted" aria-hidden="true" />
                <Command.Input
                  autoFocus
                  value={query}
                  onValueChange={setQuery}
                  placeholder={`搜索全部项目、${siteData.posts.length} 篇博客、时间线或快捷动作（支持空格多词）...`}
                  className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
                />
                {notice && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-900/20 bg-[#eef5f0] px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#285943]">
                    <Check size={12} aria-hidden="true" />
                    {notice}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="关闭快捷搜索"
                  className="rounded p-1 text-muted hover:text-text"
                >
                  <X size={16} />
                </button>
              </div>

              <Command.List className="max-h-96 overflow-y-auto p-2">
                {displayedItems.length === 0 ? (
                  <Command.Empty className="px-4 py-8 text-center text-sm text-muted">
                    未找到匹配结果，可以尝试搜索「Qling」「MySQL」「线程」或「简历」
                  </Command.Empty>
                ) : (
                  groupedItems.map((group) => (
                    <Command.Group
                      key={group.category}
                      heading={group.category}
                      className="mb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.68rem] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-muted"
                    >
                      {group.items.map((item) => (
                        <Command.Item
                          key={item.id}
                          value={item.id}
                          onSelect={() => {
                            void executeItem(item);
                          }}
                          className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-text transition-colors data-[selected=true]:bg-surface-muted data-[selected=true]:text-[#285943]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {renderIcon(item)}
                            <span className="truncate font-medium">{item.label}</span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {item.subtitle && (
                              <span className="hidden font-mono text-[0.7rem] text-muted sm:inline">
                                {item.subtitle}
                              </span>
                            )}
                            <span className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[0.68rem] text-muted">
                              {item.badge}
                            </span>
                          </div>
                        </Command.Item>
                      ))}
                    </Command.Group>
                  ))
                )}
              </Command.List>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-muted/50 px-4 py-2 font-mono text-[0.7rem] text-muted">
                <span>↑↓ 选择 · ↵ 执行 · Esc 关闭</span>
                <span>已索引 {allItems.length} 项（含全部项目、{siteData.posts.length} 篇 CSDN 博客与时间线）</span>
              </div>
            </Command>
          </div>
        </div>
      )}
    </>
  );
}
