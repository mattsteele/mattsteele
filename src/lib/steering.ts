import { readFileSync } from "node:fs";
import { GITHUB_URL } from "@/lib/site";

/**
 * The steering files, linked to their source on GitHub. They are read from
 * `main`, so the links work once v10 has launched.
 */
export const STEERING_FILES = [
	{ path: "AGENTS.md", about: "briefing" },
	{ path: ".steering/north-star.md", about: "principles" },
	{ path: ".steering/tokens.md", about: "color + spacing" },
	{ path: ".steering/components.md", about: "building blocks" },
	{ path: ".steering/content.md", about: "voice + claims" },
	{ path: ".steering/release.md", about: "shipping" },
].map((file) => ({
	...file,
	href: `${GITHUB_URL}/mattsteele/blob/main/${file.path}`,
}));

/**
 * Each rule is a line such as "1. **Title.** Text", read once at build time.
 * Import it in server components only.
 */
export const NORTH_STAR_RULES = [
	...readFileSync(".steering/north-star.md", "utf8").matchAll(
		/^\d+\. \*\*(.+?)\.\*\* (.+)$/gm,
	),
].map(([, title, text]) => ({ title: title!, text: text! }));

if (NORTH_STAR_RULES.length === 0) {
	throw new Error("No rules found in .steering/north-star.md");
}
