import { siteData } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-12 md:py-16">
      <section className="content-card mb-8 flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <Badge>PDF 简历</Badge>
          <h1 className="mt-3 text-3xl font-bold text-zinc-950 md:text-4xl">张子阳 · AI Agent 开发实习生</h1>
          <p className="mt-2 text-sm font-medium text-zinc-600">
            郑州轻工业大学 · 软件工程（大二） · 第 17 届蓝桥杯 Java 省赛二等奖 · 2026 年 12 月更新
          </p>
        </div>
        <Button href={siteData.site.resume} download="张子阳-AI-Agent开发实习生-20261207.pdf">
          下载 PDF 简历
        </Button>
      </section>

      <section className="content-card overflow-hidden p-4 md:p-8 shadow-card">
        <figure>
          <div className="overflow-hidden rounded-button border border-zinc-200 bg-white shadow-subtle">
            {/* The generated preview avoids browser-specific PDF plugin failures. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="张子阳 AI Agent 开发实习生简历预览"
              className="h-auto w-full"
              decoding="async"
              height="2105"
              src="/resume-preview.jpg"
              width="1490"
            />
          </div>
          <figcaption className="flex flex-col gap-3 px-1 pb-1 pt-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-semibold text-zinc-800">以上为 PDF 第一页的高清预览。</span>
            <Button href={siteData.site.resume} external variant="secondary">
              打开 PDF 原文件
            </Button>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
