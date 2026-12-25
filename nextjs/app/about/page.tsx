import { MapPin, Mail, Sparkles, BookOpen, Compass } from "lucide-react";
import { siteData } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-12 border-b border-line pb-14 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Badge>关于我</Badge>
            <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-text md:text-5xl">
              我正在成为什么样的开发者
            </h1>
            <p className="mt-5 text-lg font-medium leading-8 text-text">
              {siteData.profile.positioning}
            </p>
            <p className="mt-4 leading-8 text-muted">{siteData.profile.intro}</p>
          </div>

          <aside className="flex flex-col justify-between border-t border-line pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div className="space-y-6">
              <div className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-muted-light">
                基础信息
              </div>
              <div>
                <div className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-light">
                  角色
                </div>
                <div className="mt-1 font-serif text-lg font-bold text-text">
                  {siteData.profile.role}
                </div>
              </div>
              <div>
                <div className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-light">
                  教育与荣誉
                </div>
                <div className="mt-1 text-sm font-semibold text-text">
                  郑州轻工业大学 · 软件工程（大二）
                </div>
                <div className="mt-1 text-xs leading-relaxed text-muted">
                  第 17 届蓝桥杯全国软件和信息技术专业人才大赛 Java 省赛二等奖
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-text">
                <MapPin aria-hidden="true" size={16} strokeWidth={1.8} className="shrink-0 text-accent" />
                <span>{siteData.profile.location}</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm">
                <Mail aria-hidden="true" size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-accent" />
                <div className="flex flex-col gap-1 font-mono text-xs text-text">
                  <a
                    className="transition-colors hover:text-accent"
                    href={`mailto:${siteData.profile.email.user}@${siteData.profile.email.domain}`}
                  >
                    {siteData.profile.email.user}@{siteData.profile.email.domain}
                  </a>
                  {siteData.profile.additionalEmails?.map((email) => (
                    <a
                      className="transition-colors hover:text-accent"
                      href={`mailto:${email}`}
                      key={email}
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl md:mt-20">
        <div className="grid gap-10 md:grid-cols-3">
          <article className="border-t border-line pt-6">
            <div className="flex items-center gap-2 text-accent">
              <Compass size={16} aria-hidden="true" />
              <Badge variant="outline">当前方向</Badge>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-text">当前方向</h2>
            <p className="mt-3 text-sm text-muted">我正在把学习重心收束成几个清晰方向。</p>
            <ul className="mt-5 space-y-3">
              {siteData.profile.currentFocus.map((focus) => (
                <li key={focus} className="flex items-start gap-3 text-sm">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span className="leading-relaxed text-text">{focus}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="border-t border-line pt-6">
            <div className="flex items-center gap-2 text-accent">
              <Sparkles size={16} aria-hidden="true" />
              <Badge variant="outline">我的方法</Badge>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-text">
              我更相信边做边理解，而不是只堆概念
            </h2>
            <ul className="mt-5 space-y-3">
              {siteData.profile.strengths.map((strength) => (
                <li key={strength} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span className="leading-relaxed text-text">{strength}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col justify-between border-t border-line pt-6">
            <div>
              <div className="flex items-center gap-2 text-accent">
                <BookOpen size={16} aria-hidden="true" />
                <Badge variant="outline">为什么做这个站</Badge>
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-text">为什么做这个站</h2>
              <p className="mt-3 text-sm font-medium text-text">
                我在这里集中介绍自己的项目、文章和学习经历。
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                我把分散在 GitHub、CSDN 和不同阶段项目里的内容整理到一起，方便你了解我正在做什么、做过什么，以及我接下来想继续深入的方向。
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-5">
              <Button href={siteData.site.github} external>GitHub</Button>
              <Button href={siteData.site.blog} external variant="secondary">CSDN</Button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
