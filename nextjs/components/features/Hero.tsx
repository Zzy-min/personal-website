import { siteData } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { SiteLink } from "@/components/ui/SiteLink";

const engineeringPillars = [
  "Local-First Agent 状态机与断点恢复",
  "Responses SSE 协议转换与有界重试",
  "可追溯证据契约与自动化评测门禁",
];

export function Hero() {
  return (
    <section data-home-section="hero" className="hero-field mx-auto max-w-7xl px-4 pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.42fr)_minmax(20rem,0.58fr)] md:items-start md:gap-14">
        <div className="hero-copy">
          <div className="availability">
            <span aria-hidden="true" />
            正在寻找 AI Agent 开发实习机会 · 软件工程本科（大二）
          </div>

          <h1 className="hero-title" aria-label={siteData.profile.headline}>
            <span className="hero-title-lead">把想法做成</span>
            <span className="hero-title-focus">能运行、能验证的项目</span>
          </h1>

          <p className="hero-positioning">{siteData.profile.positioning}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="核心工程方法论">
            {engineeringPillars.map((pillar) => (
              <li
                key={pillar}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-[#f3f7f4] px-3.5 py-1.5 font-mono text-xs font-medium text-[#285943]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#285943]" aria-hidden="true" />
                {pillar}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <Button href={siteData.site.resume} download="张子阳-AI-Agent开发实习生-20261207.pdf">下载 PDF 简历</Button>
            <Button href="/resume" variant="secondary">在线预览</Button>
            <SiteLink href="/projects" className="text-link">查看项目 <span aria-hidden="true">↗</span></SiteLink>
          </div>
        </div>

        <aside className="hero-note" aria-label="个人简介">
          <div className="flex items-center justify-between border-b border-line/80 pb-3">
            <p className="section-kicker">ABOUT / PROFILE</p>
            <span className="font-mono text-xs font-semibold text-[#285943]">2026 EDITION</span>
          </div>
          <p>{siteData.profile.intro}</p>

          <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-xl border border-line/90 bg-bg/80 p-3 text-center">
            {siteData.metrics.map((metric) => (
              <div key={metric.label} className="px-1">
                <div className="font-serif text-xl font-bold text-text">{metric.value}</div>
                <div className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-muted">{metric.label}</div>
              </div>
            ))}
          </div>

          <dl>
            <div>
              <dt>教育与荣誉</dt>
              <dd>郑州轻工业大学 · 蓝桥杯 Java 省赛二等奖</dd>
            </div>
            <div>
              <dt>位置</dt>
              <dd>{siteData.profile.location}</dd>
            </div>
            <div>
              <dt>方向</dt>
              <dd>AI Agent 工具链 / 全栈应用</dd>
            </div>
            <div>
              <dt>常用语言</dt>
              <dd>Java · Python · TypeScript · C</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
