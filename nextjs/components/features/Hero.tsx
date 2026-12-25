import { siteData } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { SiteLink } from "@/components/ui/SiteLink";
import { HeroContactBar } from "@/components/features/HeroContactBar";

export function Hero() {
  const postMetric = siteData.metrics.find((item) => item.key === "posts")?.value ?? String(siteData.posts.length);
  const contactEmail =
    siteData.profile.additionalEmails?.[0] ??
    `${siteData.profile.email.user}@${siteData.profile.email.domain}`;

  return (
    <section
      data-home-section="hero"
      className="hero-field mx-auto max-w-6xl px-4 pb-16 pt-12 md:pb-24 md:pt-20"
    >
      <div className="max-w-4xl">
        <div className="availability">
          <span aria-hidden="true" />
          <p className="m-0">
            正在寻找 AI Agent 开发实习机会 · <span className="whitespace-nowrap">软件工程本科（大二）</span>
          </p>
        </div>

        <h1 className="hero-title" aria-label={siteData.profile.headline}>
          <span className="hero-title-lead">把想法做成</span>
          <span className="hero-title-focus">能运行、能验证的项目</span>
        </h1>

        <p className="hero-positioning">{siteData.profile.positioning}</p>

        <div className="hero-actions">
          <Button href={siteData.site.resume} download="张子阳-AI-Agent开发实习生-20261207.pdf">
            下载 PDF 简历
          </Button>
          <Button href="/resume" variant="secondary">
            在线预览
          </Button>
          <SiteLink href="/projects" className="text-link">
            查看项目 <span aria-hidden="true">↗</span>
          </SiteLink>
        </div>

        <HeroContactBar
          email={contactEmail}
          githubUrl={siteData.site.github}
          blogUrl={siteData.site.blog}
        />
      </div>

      <dl
        className="mt-14 grid gap-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4"
        aria-label="核心背景与工程摘要"
      >
        <div>
          <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-light">
            教育与荣誉
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-text">
            郑州轻工业大学 · 蓝桥杯 Java 省赛二等奖
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-light">
            核心方向
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-text">
            AI Agent 工具链 · 多模型路由 · 全栈交付
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-light">
            主力语言
          </dt>
          <dd className="mt-1.5 font-mono text-sm text-text">
            Java · Python · TypeScript · C
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-light">
            公开沉淀
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-text tabular-num">
            {siteData.projects.filter((p) => p.featured).length} 个精选项目 · {postMetric} 篇技术文章
          </dd>
        </div>
      </dl>
    </section>
  );
}
