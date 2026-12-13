// Fails if a color pair used on the site misses WCAG 2.2 AA in either theme.
// Reads the tokens from the token file. Add a pair when a new one is used.
import { readFileSync } from "node:fs";

const TEXT = 4.5;
const NON_TEXT = 3;
const GROUNDS = ["bg", "surface"];
const LADDER = [1, 2, 3, 4, 5, 6].map((step) => `ladder-${step}`);

// [foreground tokens, background tokens, minimum ratio]
// "a + b" is the see-through color b on top of a.
const PAIRS = [
	[
		[
			"text",
			"text-strong",
			"text-secondary",
			"text-muted",
			"accent-text",
			"accent-text-hover",
		],
		GROUNDS,
		TEXT,
	],
	[["on-inverse"], ["surface-inverse"], TEXT],
	[["on-accent"], ["accent-fill", "accent-fill + hover-on-accent"], TEXT],
	[["text"], GROUNDS.map((ground) => `${ground} + hover-on-bg`), TEXT],
	[["on-ladder"], LADDER, TEXT],
	[["border-strong", "focus-ring"], GROUNDS, NON_TEXT],
	[["focus-ring-inverse"], ["surface-inverse", ...LADDER], NON_TEXT],
];

const css = readFileSync("src/app/globals.css", "utf8");
const variables = new Map(
	[...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
		name,
		value.trim(),
	]),
);

function resolve(value, theme) {
	const pair = value.match(/^light-dark\(\s*(.+\)),\s*(.+\))\s*\)$/);
	if (pair) return resolve(pair[theme === "light" ? 1 : 2], theme);

	const name = value.match(/^var\((--[\w-]+)\)$/)?.[1];
	if (name && variables.has(name)) return resolve(variables.get(name), theme);

	if (/^#[\da-f]{6}$/i.test(value)) {
		const channels = [1, 3, 5].map((start) =>
			parseInt(value.slice(start, start + 2), 16),
		);
		return { channels, alpha: 1 };
	}

	const rgb = value.match(/^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/);
	if (rgb) {
		const [red, green, blue, alpha] = rgb.slice(1).map(Number);
		return { channels: [red, green, blue], alpha };
	}

	throw new Error(`Can't read the color "${value}"`);
}

/** The color you see when every layer is painted, bottom one first. */
function flatten(tokens, theme) {
	return tokens
		.split(" + ")
		.map((token) => resolve(`var(--color-${token})`, theme))
		.reduce(
			(below, { channels, alpha }) =>
				channels.map(
					(channel, index) => channel * alpha + below[index] * (1 - alpha),
				),
			[0, 0, 0],
		);
}

function luminance(channels) {
	const [red, green, blue] = channels.map((value) => {
		const channel = value / 255;
		return channel <= 0.04045
			? channel / 12.92
			: ((channel + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first, second) {
	const [dark, light] = [luminance(first), luminance(second)].sort(
		(a, b) => a - b,
	);
	return (light + 0.05) / (dark + 0.05);
}

const results = ["light", "dark"].flatMap((theme) =>
	PAIRS.flatMap(([foregrounds, backgrounds, minimum]) =>
		foregrounds.flatMap((foreground) =>
			backgrounds.map((background) => ({
				label: `${theme}: ${foreground} on ${background}`,
				minimum,
				ratio: contrast(flatten(foreground, theme), flatten(background, theme)),
			})),
		),
	),
);

const failures = results.filter(({ ratio, minimum }) => ratio < minimum);

if (failures.length > 0) {
	for (const { label, ratio, minimum } of failures) {
		console.error(`${label} is ${ratio.toFixed(2)}, needs ${minimum}`);
	}
	process.exit(1);
}

const lowest = results.reduce((a, b) => (a.ratio < b.ratio ? a : b));
console.log(
	`Contrast OK: ${results.length} pairs, lowest ${lowest.ratio.toFixed(2)} (${lowest.label}).`,
);
