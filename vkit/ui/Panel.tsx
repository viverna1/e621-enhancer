import type { ReactNode, HTMLAttributes } from "react";

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export default function Panel({
  children,
  className = "",
  ...rest
}: PanelProps) {
  return (
    <div
      className={[
        "bg-theme-bg-elev flex-1 p-3",
        "rounded-xl border border-theme-border",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
