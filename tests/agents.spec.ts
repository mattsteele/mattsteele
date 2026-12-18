import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
	await page.goto("/system/agents/");
});

test("every steering file links to its source", async ({ page }) => {
	const paths = [
		"AGENTS.md",
		...readdirSync(".steering").map((name) => `.steering/${name}`),
	];
	const links = page.locator("#files").getByRole("link");

	await expect(links).toHaveCount(paths.length);
	for (const path of paths) {
		await expect(links.filter({ hasText: path })).toHaveAttribute(
			"href",
			`https://github.com/mattsteele/mattsteele/blob/main/${path}`,
		);
	}
});

test("every North Star rule has a card", async ({ page }) => {
	const rules = [
		...readFileSync(".steering/north-star.md", "utf8").matchAll(
			/^\d+\. \*\*(.+?)\.\*\*/gm,
		),
	].map(([, title]) => title!);
	const section = page.locator("#north-star");

	await expect(section.getByRole("heading", { level: 3 })).toHaveText(rules);
	await expect(section).toContainText(`${rules.length} rules`);
});
