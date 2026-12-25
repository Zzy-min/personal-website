import { siteData } from "@/lib/data";
import { SiteLink } from "@/components/ui/SiteLink";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-line bg-bg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-10 text-sm text-muted">
        <p>© {currentYear} {siteData.profile.name} · 以实战工程和代码证据驱动</p>
        <div className="flex flex-wrap gap-5 font-medium">
          <SiteLink href="/timeline" className="transition-colors hover:text-accent">时间线</SiteLink>
          <SiteLink href="/about" className="transition-colors hover:text-accent">关于我</SiteLink>
          <SiteLink href="/rss.xml" external className="transition-colors hover:text-accent">RSS</SiteLink>
          <SiteLink href="/llms.txt" external className="transition-colors hover:text-accent">llms.txt</SiteLink>
          {siteData.socials.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              external={item.href.startsWith("http")}
              className="transition-colors hover:text-accent"
            >
              {item.label}
            </SiteLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
