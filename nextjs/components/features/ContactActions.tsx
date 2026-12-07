"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";

interface ContactActionsProps {
  primaryEmail: string;
  secondaryEmail?: string;
  githubUrl: string;
  blogUrl: string;
}

export function ContactActions({
  primaryEmail,
  secondaryEmail,
  githubUrl,
  blogUrl,
}: ContactActionsProps) {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => setCopiedEmail((curr) => (curr === email ? null : curr)), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="contact-links">
      {secondaryEmail && (
        <button
          type="button"
          onClick={() => handleCopy(secondaryEmail)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-emerald-900/25 bg-[#eef5f0] px-4 py-2 font-mono text-xs font-semibold text-[#285943] transition-colors hover:bg-[#e1efe6]"
          aria-label={`复制邮箱 ${secondaryEmail}`}
        >
          {copiedEmail === secondaryEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          <span>{copiedEmail === secondaryEmail ? "已复制 Gmail" : `复制 Gmail (${secondaryEmail})`}</span>
        </button>
      )}
      <button
        type="button"
        onClick={() => handleCopy(primaryEmail)}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs font-semibold text-text transition-colors hover:border-line-dark hover:bg-surface-muted"
        aria-label={`复制邮箱 ${primaryEmail}`}
      >
        {copiedEmail === primaryEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        <span>{copiedEmail === primaryEmail ? "已复制 QQ 邮箱" : `复制 QQ 邮箱 (${primaryEmail})`}</span>
      </button>
      <SiteLink href={`mailto:${primaryEmail}`}>QQ 邮箱</SiteLink>
      {secondaryEmail && <SiteLink href={`mailto:${secondaryEmail}`}>Gmail</SiteLink>}
      <SiteLink href={githubUrl} external>GitHub</SiteLink>
      <SiteLink href={blogUrl} external>CSDN</SiteLink>
    </div>
  );
}
