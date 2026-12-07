"use client";

import { useEffect } from "react";

export function CopyCodeEnhancer() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(".prose-article .code-block-wrap");
    const cleanups: Array<() => void> = [];

    blocks.forEach((wrap) => {
      if (wrap.querySelector(".code-copy-btn")) return;
      const pre = wrap.querySelector("pre");
      if (!pre) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.textContent = "复制代码";
      btn.setAttribute("aria-label", "复制代码");

      const handleClick = async () => {
        const text = pre.textContent ?? "";
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = "已复制 ✓";
          window.setTimeout(() => {
            btn.textContent = "复制代码";
          }, 1800);
        } catch {
          btn.textContent = "复制失败";
        }
      };

      btn.addEventListener("click", handleClick);
      wrap.appendChild(btn);
      cleanups.push(() => btn.removeEventListener("click", handleClick));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
