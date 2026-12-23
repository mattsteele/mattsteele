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
				<Icon name="sun" />
			</span>
			<span className="dark:hidden">
				<span className="sr-only">Switch to dark theme</span>
				<Icon name="moon" />
			</span>
		</IconButton>
	);
}
