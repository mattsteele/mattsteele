"use client";

import { getTheme, setTheme } from "@/lib/theme";

const iconProps = {
	className: "size-icon",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.6,
	"aria-hidden": true,
} as const;

/**
 * CSS shows the icon and label for the current theme, so the button is right
 * before React loads and needs no state.
 */
export function ThemeToggle() {
	return (
		<button
			type="button"
			onClick={() => setTheme(getTheme() === "dark" ? "light" : "dark")}
			className="flex size-target cursor-pointer items-center justify-center rounded-md border border-border-strong text-text transition-colors hover:border-accent-text"
		>
			<span className="hidden dark:block">
				<span className="sr-only">Switch to light theme</span>
				<svg {...iconProps}>
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
				</svg>
			</span>
			<span className="dark:hidden">
				<span className="sr-only">Switch to dark theme</span>
				<svg {...iconProps}>
					<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
				</svg>
			</span>
		</button>
	);
}
