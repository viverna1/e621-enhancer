import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import {
	intentText,
	sizeText,
	type VariantProps,
} from "./types";

export interface TextProps
	extends Omit<VariantProps, "disabled">, HTMLAttributes<HTMLElement> {
	localeKey?: string;
	as?: ElementType;
	children?: ReactNode;
}

export function Text({
	localeKey,
	as: Tag = "span",
	size = "md",
	intent,
	className = "",
	children,
	...props
}: TextProps) {
	return (
		<Tag
			className={twMerge(
				"text-theme-text",
				sizeText[size],
				intent && intentText[intent],
				className,
			)}
			{...props}
		>
			{children || localeKey}
		</Tag>
	);
}
