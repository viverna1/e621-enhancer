import type { SVGProps } from "react";
import { twMerge } from "tailwind-merge";
import { icons, type IconName } from "@vkit/icons";
import {
	defaultVariantProps,
	intentText,
	sizePx,
	type VariantProps,
} from "./types";

export interface IconProps extends VariantProps, SVGProps<SVGSVGElement> {
	icon: IconName;
	outline?: boolean;
	title?: string;
	className?: string;
}

export function Icon({
	icon,
	size = defaultVariantProps.size,
	intent,
	outline = false,
	disabled = false,
	title,
	className = "",
	...props
}: IconProps) {
	const IconComp = icons[icon];

	return (
		<IconComp
			aria-hidden={title ? undefined : true}
			role={title ? "img" : undefined}
			width={sizePx[size]}
			height={sizePx[size]}
			className={twMerge(
				"shrink-0",
				intent && intentText[intent],
				disabled && "pointer-events-none opacity-50",
				outline && "fill-none stroke-current stroke-2",
				className,
			)}
			{...props}
		>
			{title ? <title>{title}</title> : null}
		</IconComp>
	);
}
