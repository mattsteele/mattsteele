// Makes src/assets/share.png, the picture shown when a page is shared. It uses
// the built site's fonts and tokens. Run `npm run build` first.
import { statSync } from "node:fs";
import { chromium } from "@playwright/test";
import { openBuiltPage } from "./lib/open-built-page.mjs";

const IMAGE = "src/assets/share.png";

// The favicon tile from public/favicon/icon.svg.
const mark = `
	<svg viewBox="0 0 48 48" style="height: 112px; flex: none">
		<rect width="48" height="48" rx="8" style="fill: var(--rose-700)" />
		<g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="stroke: var(--white)">
			<path d="M13 16l9 8-9 8" />
			<path d="M26 33h10" />
		</g>
	</svg>`;

const html = `
	<div style="display: flex; flex-direction: column; height: 630px; background: var(--color-bg)">
		<div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 28px; padding: 0 80px">
			<p style="font: 400 28px var(--font-mono); color: var(--color-accent-text)">mattsteele.dev</p>
			<div style="display: flex; align-items: center; gap: 40px">
				${mark}
				<p style="font: 400 124px/1 var(--font-mono); letter-spacing: -0.04em; word-spacing: -0.3em; text-transform: uppercase; color: var(--color-text-strong)">Matt Steele</p>
			</div>
			<p style="font: 400 40px var(--font-sans); color: var(--color-text-secondary)">Senior Software Engineer</p>
		</div>
		${[1, 2, 3, 4, 5, 6].map((step) => `<div style="height: 28px; background: var(--color-ladder-${step})"></div>`).join("")}
	</div>`;

const browser = await chromium.launch();

try {
	const page = await browser.newPage({
		viewport: { width: 1200, height: 630 },
		colorScheme: "dark",
	});
	await openBuiltPage(page, "/");
	await page.evaluate((content) => {
		document.body.innerHTML = content;
	}, html);
	await page.screenshot({ path: IMAGE });
	console.log(`${IMAGE}: ${Math.round(statSync(IMAGE).size / 1024)} KB`);
} finally {
	await browser.close();
}
