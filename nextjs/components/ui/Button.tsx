import { cn } from "@/lib/utils";
import { SiteLink } from "@/components/ui/SiteLink";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  onClick?: () => void;
  download?: boolean | string;
  disabled?: boolean;
}

export function Button({
  children,
  href,
  variant = "primary",
  external = false,
  className,
  onClick,
  download,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex min-h-11 items-center justify-center rounded-button border px-5 py-2.5 text-sm font-medium tracking-[0.01em] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-y-px disabled:pointer-events-none disabled:opacity-50 transition-colors duration-200 ease-out";

  const variantStyles = {
    primary:
      "border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:border-[var(--btn-primary-hover)] hover:bg-[var(--btn-primary-hover)]",
    secondary:
      "border-line-dark bg-transparent text-text hover:border-text hover:bg-surface-muted",
  };

  if (href) {
    return (
      <SiteLink
        href={href}
        external={external}
        className={cn(baseStyles, variantStyles[variant], className)}
        onClick={onClick}
        download={download}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </SiteLink>
    );
  }

  return (
    <button
      type="button"
      className={cn(baseStyles, variantStyles[variant], className)}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
