import type { ReactNode } from "react";

interface KeyProps {
  children: ReactNode;
  className?: string;
}

export function Key({ children, className = "" }: KeyProps) {
  return (
    <kbd
      aria-hidden="true"
      className={[
        "inline-flex items-center justify-center",
        "h-7 min-w-7 px-1.5",
        "rounded-md border border-theme-border",
        "bg-theme-surface text-theme-muted",
        "font-mono text-xs font-medium",
        "shadow-[0_1px_0_var(--color-theme-border)]",
        className,
      ].join(" ")}
    >
      {children}
    </kbd>
  );
}
