// Runs after the build. Finds placeholders such as "[DATE]" in the exported
// pages. The live site's build fails if any are left; other builds only list
// them. Cloudflare sets CF_PAGES_BRANCH.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "dist";
const IS_LIVE = process.env.CF_PAGES_BRANCH === "main";

// Scripts aren't text, and <pre> shows the steering files as they are.
const NOT_COPY = /<(script|style|pre)\b[\s\S]*?<\/\1>/g;
// "[—]" marks a number still to be measured.
const PLACEHOLDER = /\[(?:[A-Z][^\]]*|—)\]/g;

const found = readdirSync(OUTPUT_DIR, { recursive: true })
	.filter((file) => file.endsWith(".html"))
	.sort()
	.flatMap((file) => {
		const text = readFileSync(join(OUTPUT_DIR, file), "utf8")
			.replace(NOT_COPY, "")
			.replace(/<!--.*?-->/g, "")
			.replace(/<[^>]+>/g, "\n");
		return [...text.matchAll(PLACEHOLDER)].map(
			([match]) => `${file}: ${match}`,
		);
	});

if (found.length === 0) {
	console.log("Placeholders OK: none left.");
} else if (IS_LIVE) {
	console.error(found.join("\n"));
	console.error(`\n${found.length} placeholder(s) can't go on the live site.`);
	process.exit(1);
} else {
	console.log(`${found.length} placeholder(s) to fill before launch.`);
}
