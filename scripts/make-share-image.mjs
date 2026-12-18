// Makes src/assets/share.png, the picture shown when a page is shared. It uses
// the built site's fonts and tokens. Run `npm run build` first.
import { statSync } from "node:fs";
import { chromium } from "@playwright/test";
import { openBuiltPage } from "./lib/open-built-page.mjs";

const IMAGE = "src/assets/share.png";

const html = `
	<div style="display: flex; flex-direction: column; height: 630px; background: var(--color-bg)">
		<div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 28px; padding: 0 80px">
			<p style="font: 400 28px var(--font-mono); color: var(--color-accent-text)">mattsteele.dev</p>
			<p style="font: 400 124px/1 var(--font-mono); letter-spacing: -0.04em; word-spacing: -0.3em; text-transform: uppercase; color: var(--color-text-strong)">Matt Steele</p>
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
