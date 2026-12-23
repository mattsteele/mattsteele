export type Theme = "light" | "dark";

/** Same key as v9, so returning visitors keep their choice. */
const STORAGE_KEY = "theme";

/** Runs in <head> before the first paint, so the wrong theme never shows. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.classList.add(t)}catch(e){}})()`;

/** The visitor's choice if there is one, otherwise the system setting. */
export function getTheme(): Theme {
	const { classList } = document.documentElement;
	if (classList.contains("dark")) return "dark";
	if (classList.contains("light")) return "light";
	return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function setTheme(theme: Theme) {
	document.documentElement.classList.remove("light", "dark");
	document.documentElement.classList.add(theme);

	try {
		localStorage.setItem(STORAGE_KEY, theme);
	} catch {
		// Storage can be blocked. The choice then lasts until the page reloads.
	}
}
