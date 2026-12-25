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

test("the loop is a list, one row on wide screens and one column on phones", async ({
	page,
}) => {
	const list = page.locator("#loop ol");

	// Screen readers hear the steps in order, without the arrows.
	await expect(list).toMatchAriaSnapshot(`
		- list:
		  - listitem: North Star + steering files
		  - listitem: Agent drafts the change
		  - listitem: "Checks run: tokens, contrast, build"
		  - listitem: I review in both themes
		  - listitem: Release
	`);
	for (const [width, rows] of [
		[1280, 1],
		[390, 5],
	] as const) {
		await page.setViewportSize({ width, height: 900 });
		const tops = await list
			.locator("> li")
			.evaluateAll((items) =>
				items.map((item) => Math.round(item.getBoundingClientRect().top)),
			);
		expect(new Set(tops).size).toBe(rows);
	}
});
