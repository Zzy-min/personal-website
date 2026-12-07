"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { CommandPalette } from "@/components/features/CommandPalette";

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 md:min-h-[4.25rem]">
        <SiteLink href="/" className="group flex items-center gap-3 focus-visible:outline-none">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-zinc-900 font-mono text-sm font-bold text-white transition-transform group-hover:scale-105">
            Z
          </span>
          <div className="flex items-baseline gap-2.5">
            <strong className="font-serif text-xl tracking-[-0.02em] text-text">{siteData.profile.name}</strong>
            <span className="hidden text-xs tracking-[0.04em] text-muted sm:inline font-mono">AI 应用开发者</span>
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
        className={`border-t border-line bg-surface/95 backdrop-blur-xl px-4 py-3 md:hidden ${isMobileMenuOpen ? "grid animate-fade-in gap-1" : "hidden"}`}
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
