import { siteData } from "@/lib/data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-14 md:py-20">
      <section className="mb-10 flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge>PDF 简历</Badge>
          <h1 className="mt-4 font-serif text-3xl font-bold text-text md:text-4xl">
            张子阳 · AI Agent 开发实习生
          </h1>
          <p className="mt-2.5 text-sm text-muted">
            郑州轻工业大学 · 软件工程（大二） · 第 17 届蓝桥杯 Java 省赛二等奖 · 2026 年 12 月更新
          </p>
        </div>
        <Button href={siteData.site.resume} download="张子阳-AI-Agent开发实习生-20261207.pdf">
          下载 PDF 简历
        </Button>
      </section>

      <section className="overflow-hidden rounded-lg border border-line bg-mat p-4 md:p-8">
        <figure>
          <div className="overflow-hidden rounded border border-line bg-white shadow-card">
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
          <figcaption className="flex flex-col gap-3 px-1 pb-1 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span className="font-medium text-text">以上为 PDF 第一页的高清预览。</span>
            <Button href={siteData.site.resume} external variant="secondary">
              打开 PDF 原文件
            </Button>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
