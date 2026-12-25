import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-md border px-2.5 py-0.5 font-mono text-[0.7rem] font-medium uppercase leading-none tracking-[0.14em] transition-colors",
        variant === "outline"
          ? "border-line bg-transparent text-muted hover:border-line-dark hover:text-text"
          : "border-line bg-surface-muted text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
