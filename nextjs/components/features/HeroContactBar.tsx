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
      className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted"
      aria-label="快捷联系方式"
    >
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`一键复制联系邮箱 ${email}`}
        className={`inline-flex min-h-8 items-center gap-1.5 rounded-md border px-3 py-1 font-mono text-xs font-medium transition-colors ${
          copied
            ? "border-accent bg-accent-soft text-accent"
            : "border-line-dark bg-surface text-text hover:border-accent hover:text-accent"
        }`}
      >
        {copied ? <Check size={13} aria-hidden="true" /> : <Mail size={13} aria-hidden="true" />}
        <span>{copied ? "已复制邮箱" : email}</span>
        {!copied && <Copy size={12} className="opacity-60" aria-hidden="true" />}
      </button>
      <span className="hidden text-line-dark sm:inline" aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-3 whitespace-nowrap">
        <SiteLink
          href={githubUrl}
          external
          className="inline-flex min-h-8 items-center font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          GitHub ↗
        </SiteLink>
        <span className="text-line-dark" aria-hidden="true">·</span>
        <SiteLink
          href={blogUrl}
          external
          className="inline-flex min-h-8 items-center font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          CSDN ↗
        </SiteLink>
      </span>
    </div>
  );
}
