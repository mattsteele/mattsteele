// Makes the résumé PDF from the built page. Run `npm run build` first, commit
// both files it writes, and run it again after any change to the résumé.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { openBuiltPage } from "./lib/open-built-page.mjs";

const PDF = "public/resume/matt-steele-resume.pdf";
const RECORD = "scripts/resume-pdf.json";

const hash = (data) => createHash("sha256").update(data).digest("hex");

const browser = await chromium.launch();

try {
	const page = await browser.newPage({ reducedMotion: "reduce" });

	await openBuiltPage(page, "/resume/");

	const text = await page.locator("main").textContent();
	const pdf = await page.pdf({
		preferCSSPageSize: true,
		tagged: true,
		outline: true,
	});

	writeFileSync(PDF, pdf);
	// tests/resume.spec.ts compares these, so an old PDF can't ship.
	writeFileSync(
		RECORD,
		`${JSON.stringify({ text: hash(text), pdf: hash(pdf) }, null, "\t")}\n`,
	);
	console.log(`${PDF}: ${Math.round(pdf.length / 1024)} KB`);
} finally {
	await browser.close();
}
