import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SiteLink } from "@/components/ui/SiteLink";
import { siteData } from "@/lib/data";

const nowTracks = [
  {
    kicker: "01 / AGENT WORKBENCH",
    title: "推进轻灵 Qling v2.0.0 全栈加固与容器评测",
    detail:
      "在 v1.5.0 完成 GitHub / npm / WinGet / Scoop 四渠道发布后，当前重点推进 SQLite 状态机不变量（I1-I8）属性测试、Computer Use v3 后台画中画执行与容器化 SWE-bench / OSWorld 评测回路稳定化。",
    href: "/projects/qling",
    cta: "查看轻灵 Qling 案例",
  },
  {
    kicker: "02 / OPEN SOURCE",
    title: "持续跟进 codex-router 与个人站点技术基建",
    detail:
      "在 duolahypercho/codex-router 合入 8 个 PR（#178–#376）的基础上持续关注协议兼容与 Windows 安全运维；同步完成个人站点的 PNG OG 卡片、RSS 订阅、/llms.txt 与 CDN 缓存策略升级。",
    href: "/projects/codex-router",
    cta: "查看 codex-router 案例",
  },
  {
    kicker: "03 / INTERNSHIP",
    title: "寻找 AI Agent 开发 / 全栈工程实习机会",
    detail:
      "郑州轻工业大学软件工程大二在读，熟悉 Java、Python、TypeScript，具备本地优先 Agent 状态机、多模型路由网关、微信小程序与 FastAPI/Undertow 全栈交付经验，可支持远程或线下实习。",
    href: "/resume",
    cta: "查看与下载最新简历",
  },
];

export default function NowPage() {
  return (
    <div className="page-shell">
      <section className="mx-auto max-w-5xl">
        <div className="page-intro">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>NOW / 近况</Badge>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              最后更新：2026-12-07
            </span>
          </div>
          <h1>我此刻正在专注的事情</h1>
          <p>
            借鉴独立开发者数字花园的 <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm">/now</code> 约定，集中同步我当前正在打磨的项目主线、开源协作与求职状态。
          </p>
        </div>

        <div className="mt-10 space-y-5">
          {nowTracks.map((track) => (
            <article key={track.kicker} className="content-card p-6 md:p-8">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#285943]">
                {track.kicker}
              </div>
              <h2 className="mt-2 text-2xl font-bold text-zinc-950">{track.title}</h2>
              <p className="mt-3 text-base leading-7 text-zinc-700">{track.detail}</p>
              <div className="mt-5">
                <SiteLink href={track.href} className="text-link">
                  {track.cta} <span aria-hidden="true">↗</span>
                </SiteLink>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3.5 border-t border-zinc-200 pt-8">
          <Button href={siteData.site.resume} download="张子阳-AI-Agent开发实习生-20261207.pdf">
            下载 PDF 简历
          </Button>
          <Button href="/projects" variant="secondary">
            浏览全部项目
          </Button>
          <Button href="/blog" variant="secondary">
            阅读技术文章
          </Button>
        </div>
      </section>
    </div>
  );
}
