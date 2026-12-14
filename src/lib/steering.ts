import { readFileSync } from "node:fs";

/**
 * The real steering files, read once at build time, so /system/agents always
 * matches the repo. Import it in server components only.
 */
const FILES = [
	{ slug: "", path: "AGENTS.md", about: "briefing" },
	{ slug: "north-star", path: ".steering/north-star.md", about: "principles" },
	{ slug: "tokens", path: ".steering/tokens.md", about: "color + spacing" },
	{
		slug: "components",
		path: ".steering/components.md",
		about: "building blocks",
	},
	{ slug: "content", path: ".steering/content.md", about: "voice + claims" },
	{ slug: "release", path: ".steering/release.md", about: "shipping" },
];

export const STEERING_FILES = FILES.map(({ slug, path, about }) => ({
	slug,
	path,
	about,
	href: slug ? `/system/agents/${slug}/` : "/system/agents/",
	text: readFileSync(path, "utf8").trim(),
}));

export type SteeringFile = (typeof STEERING_FILES)[number];

export function getSteeringFile(slug: string) {
	const file = STEERING_FILES.find((item) => item.slug === slug);
	if (!file) throw new Error(`No steering file for "${slug}"`);
	return file;
}

/** Each rule is a line such as "1. **Title.** Text". */
export const NORTH_STAR_RULES = [
	...getSteeringFile("north-star").text.matchAll(
		/^\d+\. \*\*(.+?)\.\*\* (.+)$/gm,
	),
].map(([, title, text]) => ({ title: title!, text: text! }));

if (NORTH_STAR_RULES.length === 0) {
	throw new Error("No rules found in .steering/north-star.md");
}
