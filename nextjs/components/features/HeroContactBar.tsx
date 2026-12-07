"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";

interface HeroContactBarProps {
  email: string;
  githubUrl: string;
  blogUrl: string;
}

export function HeroContactBar({ email, githubUrl, blogUrl }: HeroContactBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div
      className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted"
      aria-label="快捷联系方式"
    >
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`一键复制联系邮箱 ${email}`}
        className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-emerald-900/20 bg-[#eef5f0] px-3 py-1 font-mono text-xs font-semibold text-[#285943] transition-colors hover:bg-[#e1efe6]"
      >
        {copied ? <Check size={13} aria-hidden="true" /> : <Mail size={13} aria-hidden="true" />}
        <span>{copied ? "已复制邮箱" : email}</span>
        {!copied && <Copy size={12} className="opacity-70" aria-hidden="true" />}
      </button>
      <span className="hidden h-3.5 w-px bg-line sm:inline-block" aria-hidden="true" />
      <SiteLink
        href={githubUrl}
        external
        className="inline-flex min-h-8 items-center font-mono font-medium text-muted transition-colors hover:text-text"
      >
        GitHub ↗
      </SiteLink>
      <SiteLink
        href={blogUrl}
        external
        className="inline-flex min-h-8 items-center font-mono font-medium text-muted transition-colors hover:text-text"
      >
        CSDN ↗
      </SiteLink>
    </div>
  );
}
