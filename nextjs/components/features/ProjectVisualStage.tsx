"use client";

import { useState } from "react";

export interface VisualSlide {
  label: string;
  src: string;
  alt: string;
}

export function ProjectVisualStage({
  slides,
  caption,
  catalogCode,
}: {
  slides: VisualSlide[];
  caption?: string;
  catalogCode?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (slides.length === 0) return null;

  const current = slides[activeIndex] ?? slides[0];
  const labelText = [catalogCode, caption ?? current.label].filter(Boolean).join(" · ");

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-mat">
      {(labelText || slides.length > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5">
          <span className="font-mono text-[0.72rem] tracking-[0.06em] text-muted tabular-num">
            {labelText}
          </span>
          {slides.length > 1 && (
            <div className="flex items-center gap-4" role="tablist" aria-label="视图切换">
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                  className={`font-mono text-[0.72rem] transition-colors ${
                    idx === activeIndex
                      ? "font-semibold text-accent underline underline-offset-4"
                      : "text-muted-light hover:text-text"
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="p-4 md:p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={current.alt}
          className="aspect-[16/7] w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.005]"
          src={current.src}
        />
      </div>
    </div>
  );
}
