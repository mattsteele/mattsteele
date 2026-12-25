// Runs after `next build` and before add-csp.mjs, which hashes the inline
// scripts this edits. Measures the home page as Cloudflare serves it: its HTML
// and every file from /_next/static it links to, compressed with Brotli except
// fonts and images, which are compressed already. Analytics aren't counted:
// they load only on the live site. Writes the result where
// src/components/system/quality.tsx leaves the marker.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { brotliCompressSync } from "node:zlib";

const OUTPUT_DIR = "dist";
const MARKER = "[HOME PAGE WEIGHT]";
const PRECOMPRESSED = /\.(?:woff2|webp|avif|png|jpe?g|gif)$/;
const LINKED_ASSET = /(?:src|href)="(\/_next\/static\/[^"]+)"/g;

const served = (file, contents) =>
	PRECOMPRESSED.test(file)
		? contents.length
		: brotliCompressSync(contents).length;

const html = readFileSync(join(OUTPUT_DIR, "index.html"));
const assets = new Set(
	[...html.toString().matchAll(LINKED_ASSET)].map(([, path]) => path),
);

let bytes = served("index.html", html);
for (const asset of assets) {
	const file = join(OUTPUT_DIR, asset);
	if (!existsSync(file)) {
		throw new Error(`index.html links to ${asset}, which isn't in dist/`);
	}
	bytes += served(file, readFileSync(file));
}
const weight = `${Math.round(bytes / 1024)} KB`;

// The page and the data Next.js loads for it on client-side navigation.
const files = readdirSync(OUTPUT_DIR, { recursive: true })
	.filter((file) => /\.(?:html|txt)$/.test(file))
	.map((file) => join(OUTPUT_DIR, file))
	.filter((file) => readFileSync(file, "utf8").includes(MARKER));

if (files.length === 0) throw new Error(`No ${MARKER} marker in dist/`);
for (const file of files) {
	writeFileSync(file, readFileSync(file, "utf8").replaceAll(MARKER, weight));
}

console.log(`Home page weight: ${weight}, written to ${files.length} file(s).`);
