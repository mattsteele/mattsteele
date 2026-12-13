"use client";

import { Icon } from "@/components/icon";
import { IconButton } from "@/components/icon-button";
import { getTheme, setTheme } from "@/lib/theme";

/**
 * CSS shows the icon and label for the current theme, so the button is right
 * before React loads and needs no state.
 */
export function ThemeToggle() {
	return (
		<IconButton
			onClick={() => setTheme(getTheme() === "dark" ? "light" : "dark")}
		>
			<span className="hidden dark:block">
				<span className="sr-only">Switch to light theme</span>
				<Icon>
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
				</Icon>
			</span>
			<span className="dark:hidden">
				<span className="sr-only">Switch to dark theme</span>
				<Icon>
					<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
				</Icon>
			</span>
		</IconButton>
	);
}
