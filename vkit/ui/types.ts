export type Size = "sm" | "md" | "lg";
export type Intent = "primary" | "success" | "danger" | "warn" | "muted";

export interface VariantProps {
	size?: Size;
	intent?: Intent;
	disabled?: boolean;
}

export const sizePx: Record<Size, number> = { sm: 16, md: 20, lg: 24 };

export const sizeText: Record<Size, string> = {
	sm: "text-xs",
	md: "text-sm",
	lg: "text-base",
};

export const intentText: Record<Intent, string> = {
	primary: "text-theme-accent",
	success: "text-intent-success",
	danger: "text-intent-danger",
	warn: "text-intent-warn",
	muted: "text-theme-muted",
};
