// Runs after `next build`. Adds a Content Security Policy to every exported
// page that allows only that page's own inline scripts, by hash.
// The other directives are in public/_headers. See .steering/release.md.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "dist";
const SCRIPT_SOURCES = [
	"'self'",
	"https://www.googletagmanager.com",
	"https://static.cloudflareinsights.com",
];
const CHARSET = /<meta charset="utf-8"\s*\/?>/i;
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi;

const pages = readdirSync(OUTPUT_DIR, { recursive: true }).filter((file) =>
	file.endsWith(".html"),
);

if (pages.length === 0) throw new Error(`No pages found in ${OUTPUT_DIR}/`);

for (const page of pages) {
	const path = join(OUTPUT_DIR, page);
	const html = readFileSync(path, "utf8");
	const charset = html.match(CHARSET);

	// The policy only covers what comes after it, so it has to come first.
	if (!charset || html.slice(0, charset.index).includes("<script")) {
		throw new Error(`${path}: expected the charset tag before any script`);
	}

	const hashes = [...html.matchAll(INLINE_SCRIPT)].map(
		([, script]) =>
			`'sha256-${createHash("sha256").update(script).digest("base64")}'`,
	);
	const sources = [...SCRIPT_SOURCES, ...new Set(hashes)].join(" ");
	const policy = `<meta http-equiv="Content-Security-Policy" content="script-src ${sources}"/>`;

	writeFileSync(
		path,
		html.replace(CHARSET, (tag) => tag + policy),
	);
}

console.log(`CSP added to ${pages.length} page(s).`);
