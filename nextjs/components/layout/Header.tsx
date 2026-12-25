"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Mail, Menu, X } from "lucide-react";
import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { CommandPalette } from "@/components/features/CommandPalette";

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedHeaderEmail, setCopiedHeaderEmail] = useState(false);
  const quickEmail =
    siteData.profile.additionalEmails?.[0] ??
    `${siteData.profile.email.user}@${siteData.profile.email.domain}`;

  const handleCopyHeaderEmail = async () => {
    try {
      await navigator.clipboard.writeText(quickEmail);
      setCopiedHeaderEmail(true);
      window.setTimeout(() => setCopiedHeaderEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${quickEmail}`;
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg backdrop-blur-md transition-colors">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 md:min-h-[4.25rem]">
        <SiteLink href="/" className="group flex items-center gap-3 focus-visible:outline-none">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-line-dark bg-surface font-serif text-base font-bold text-text transition-colors group-hover:border-text">
            Z
            <span
              className="absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-seal"
              aria-hidden="true"
            />
          </span>
          <div className="flex items-baseline gap-2.5">
            <strong className="font-serif text-xl font-bold tracking-[-0.02em] text-text">{siteData.profile.name}</strong>
            <span className="hidden font-mono text-xs tracking-[0.04em] text-muted-light sm:inline">AI 应用开发者</span>
          </div>
        </SiteLink>

        <div className="flex items-center gap-2 md:gap-4">
          <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
            {siteData.navigation.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <SiteLink
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                >
                  {item.label}
                </SiteLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyHeaderEmail}
              title={`点击复制邮箱 ${quickEmail}`}
              aria-label={`一键复制联系邮箱 ${quickEmail}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 font-mono text-xs font-semibold text-muted transition-colors hover:border-line-dark hover:text-text"
            >
              {copiedHeaderEmail ? (
                <Check size={14} className="text-accent" aria-hidden="true" />
              ) : (
                <Mail size={14} aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{copiedHeaderEmail ? "已复制" : "联系"}</span>
            </button>
            <CommandPalette />
            <ThemeToggle />
            <button
              type="button"
              className="menu-button md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileMenuOpen ? "关闭菜单" : "打开菜单"}
            >
              {isMobileMenuOpen ? <X aria-hidden="true" size={19} strokeWidth={2} /> : <Menu aria-hidden="true" size={19} strokeWidth={2} />}
            </button>
          </div>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`border-t border-line bg-surface px-4 py-3 md:hidden ${isMobileMenuOpen ? "grid animate-fade-in gap-1" : "hidden"}`}
        aria-label="移动导航"
      >
        {siteData.navigation.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <SiteLink
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`mobile-nav-link ${isActive ? "text-text font-bold bg-surface-muted" : ""}`}
            >
              {item.label}
            </SiteLink>
          );
        })}
      </nav>
    </header>
  );
}
