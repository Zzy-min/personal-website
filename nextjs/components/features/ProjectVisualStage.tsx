"use client";

import { useState } from "react";

export interface VisualSlide {
  label: string;
  src: string;
  alt: string;
}

export function ProjectVisualStage({ slides }: { slides: VisualSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (slides.length === 0) return null;

  const current = slides[activeIndex] ?? slides[0];

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#f4f1e8]/70">
      <div className="p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={current.alt}
          className="aspect-[16/7] w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          src={current.src}
        />
      </div>
      {slides.length > 1 && (
        <div className="flex items-center gap-2 border-t border-line bg-surface/80 px-3 py-2" role="tablist" aria-label="视图切换">
          {slides.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-md px-2.5 py-1 font-mono text-[0.7rem] font-semibold transition-colors ${
                idx === activeIndex
                  ? "bg-[#eef5f0] text-[#285943]"
                  : "text-muted hover:text-text"
              }`}
            >
              {slide.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
