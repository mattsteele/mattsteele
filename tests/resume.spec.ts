import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { EMPLOYER, ROLES } from "../src/lib/resume";

test("headings are in order, newest role first", async ({ page }) => {
	await page.goto("/resume/");
	const main = page.getByRole("main");

	await expect(main.getByRole("heading", { level: 1 })).toHaveText(
		"Matt Steele",
	);
	await expect(main.getByRole("heading", { level: 2 })).toHaveText([
		"Summary",
		"Experience",
		"Skills",
		"Education",
	]);
	await expect(
		page.locator("#experience").getByRole("heading", { level: 3 }),
	).toHaveText(ROLES.map(({ title }) => title));

	const starts = ROLES.map(({ start }) => start);
	expect(starts).toEqual(starts.toSorted().reverse());
});

test("dates are shown as months", async ({ page }) => {
	await page.goto("/resume/");
	const roles = page.locator("#experience ol > li");

	await expect(roles.first()).toContainText("Oct 2020 – Present");
	await expect(roles.last()).toContainText("Jun 2013 – May 2014");
});

test("contact links lead to the right places", async ({ page }) => {
	await page.goto("/resume/");
	const links = [
		["mattsteele@outlook.com", "mailto:mattsteele@outlook.com"],
		["mattsteele.dev", "https://mattsteele.dev"],
		[
			"linkedin.com/in/mattsteeledev",
			"https://www.linkedin.com/in/mattsteeledev",
		],
	] as const;

	for (const [name, href] of links) {
		await expect(
			page.getByRole("main").getByRole("link", { name, exact: true }),
		).toHaveAttribute("href", href);
	}
});

test("the employer is named on the résumé only", () => {
	const named = readdirSync("dist", { recursive: true, encoding: "utf8" })
		.filter((file) => /\.(?:html|txt|js|css|json|xml)$/.test(file))
		.filter((file) =>
			readFileSync(join("dist", file), "utf8").includes(EMPLOYER),
		);

	expect(named).toContain(join("resume", "index.html"));
	expect(named.filter((file) => !file.startsWith("resume"))).toEqual([]);
});

test("the PDF is up to date", async ({ page }) => {
	const record = JSON.parse(readFileSync("scripts/resume-pdf.json", "utf8"));
	const hash = (data: string | Buffer) =>
		createHash("sha256").update(data).digest("hex");
	await page.goto("/resume/");

	const hint = "Run `npm run build && npm run resume:pdf`, then build again";
	const text = await page.getByRole("main").textContent();
	expect(hash(text!), hint).toBe(record.text);
	const pdf = readFileSync("public/resume/matt-steele-resume.pdf");
	expect(hash(pdf), hint).toBe(record.pdf);
});

test("Download PDF saves the file", async ({ page }) => {
	await page.goto("/resume/");
	const download = page.waitForEvent("download");
	await page.getByRole("link", { name: "Download PDF" }).click();

	const file = await download;
	expect(file.suggestedFilename()).toBe("matt-steele-resume.pdf");
	expect(readFileSync(await file.path())).toEqual(
		readFileSync("public/resume/matt-steele-resume.pdf"),
	);
});

test("prints in light, with only the résumé", async ({ page }) => {
	await page.emulateMedia({ media: "print", colorScheme: "dark" });
	await page.goto("/resume/");

	await expect(page.locator("body")).toHaveCSS(
		"background-color",
		"rgb(255, 255, 255)",
	);
	await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
	await expect(page.getByRole("banner")).toBeHidden();
	await expect(page.getByRole("contentinfo")).toBeHidden();
	await expect(page.getByText("Let's talk")).toBeHidden();
	await expect(page.getByRole("link", { name: "Download PDF" })).toBeHidden();
});
