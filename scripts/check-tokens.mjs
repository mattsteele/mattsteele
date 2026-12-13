// Fails if a raw color or size is used in src/ outside the token file.
// Rules and exceptions: .steering/tokens.md
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SOURCE_DIR = "src";
const TOKEN_FILE = join("src", "app", "globals.css");
const IGNORE = "token-check-ignore:";

const PALETTE =
	"slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|mauve|olive|mist|taupe";
const COLOR_UTILITY =
	"bg|text|border(?:-[trblxyse])?|outline|ring|ring-offset|fill|stroke|from|via|to|decoration|accent|caret|divide|shadow|placeholder";

const RULES = [
	["hex color", /(?<![\w&])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])/gi],
	["color function", /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi],
	["raw size", /(?<![\w.-])-?\d*\.?\d+(?:px|rem)\b/gi],
	["arbitrary value", /(?<=[a-z])-\[[^\]\s]+\](?!(?:\/[\w-]+)?:)/gi],
	[
		"Tailwind palette class",
		new RegExp(
			`\\b(?:${COLOR_UTILITY})-(?:(?:${PALETTE})-\\d{2,3}|white|black)\\b`,
			"g",
		),
	],
];

const files = readdirSync(SOURCE_DIR, { recursive: true })
	.map((file) => join(SOURCE_DIR, file))
	.filter((file) => /\.(?:tsx?|jsx?|mjs|css|mdx)$/.test(file))
	.filter((file) => file !== TOKEN_FILE);

const problems = files.flatMap((file) =>
	readFileSync(file, "utf8")
		.split("\n")
		.flatMap((line, index) =>
			line.includes(IGNORE)
				? []
				: RULES.flatMap(([name, pattern]) =>
						[...line.matchAll(pattern)].map(
							([match]) => `${file}:${index + 1}  ${name}: ${match}`,
						),
					),
		),
);

if (problems.length > 0) {
	console.error(problems.join("\n"));
	console.error(`\n${problems.length} raw value(s). Use a token instead.`);
	process.exit(1);
}

console.log(`Tokens OK: ${files.length} file(s) checked.`);
