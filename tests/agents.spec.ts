import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const FILES = [
	["AGENTS.md", "/system/agents/"],
	[".steering/north-star.md", "/system/agents/north-star/"],
	[".steering/tokens.md", "/system/agents/tokens/"],
	[".steering/components.md", "/system/agents/components/"],
	[".steering/content.md", "/system/agents/content/"],
	[".steering/release.md", "/system/agents/release/"],
] as const;

const read = (path: string) => readFileSync(path, "utf8").trim();

for (const [path, url] of FILES) {
	test(`${path} is shown exactly as it is in the repo`, async ({ page }) => {
		await page.goto(url);

		await expect(page.getByRole("heading", { name: path })).toBeVisible();
		expect(await page.locator("pre").textContent()).toBe(read(path));
		await expect(
			page
				.getByRole("navigation", { name: "Steering files" })
				.locator("[aria-current=page]"),
		).toContainText(path);
	});
}

test("every North Star rule has a card", async ({ page }) => {
	const rules = [
		...read(".steering/north-star.md").matchAll(/^\d+\. \*\*(.+?)\.\*\*/gm),
	].map(([, title]) => title!);
	await page.goto("/system/agents/");
	const section = page.locator("#north-star");

	await expect(section.getByRole("heading", { level: 3 })).toHaveText(rules);
	await expect(section).toContainText(`${rules.length} rules`);
});

test("the North Star page shows the rules once", async ({ page }) => {
	await page.goto("/system/agents/north-star/");
	await expect(page.locator("#north-star")).toHaveCount(0);

	await page.goto("/system/agents/tokens/");
	await expect(page.locator("#north-star")).toHaveCount(1);
});

test("choosing a file keeps the reader's place", async ({ page }) => {
	await page.goto("/system/agents/");
	const link = page.getByRole("link", { name: ".steering/tokens.md" });
	await link.scrollIntoViewIfNeeded();
	await page.evaluate(() => window.scrollTo(0, 500));
	await link.click();

	await expect(page).toHaveURL(/\/tokens\/$/);
	await expect(page.getByRole("heading", { name: /tokens\.md/ })).toBeVisible();
	expect(await page.evaluate(() => window.scrollY)).toBe(500);
});

test("Copy copies the file and says so", async ({ page }) => {
	await page.goto("/system/agents/tokens/");
	// Stands in for the clipboard, which tests can't read in every browser.
	await page.evaluate(() => {
		Object.defineProperty(navigator, "clipboard", {
			value: {
				writeText: async (text: string) => {
					document.documentElement.dataset.copied = text;
				},
			},
		});
	});

	await page.getByRole("button", { name: "Copy" }).press("Enter");

	await expect(page.getByRole("status")).toHaveText("Copied");
	await expect(page.locator("html")).toHaveAttribute(
		"data-copied",
		read(".steering/tokens.md"),
	);
	await expect(page.getByRole("button", { name: "Copy" })).toBeVisible();
});

test("says when copying fails", async ({ page }) => {
	await page.goto("/system/agents/");
	await page.evaluate(() => {
		Object.defineProperty(navigator, "clipboard", {
			value: { writeText: () => Promise.reject(new Error("Blocked")) },
		});
	});

	await page.getByRole("button", { name: "Copy" }).click();

	await expect(page.getByRole("status")).toHaveText("Couldn't copy");
});

test.describe("without JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("files can still be chosen, and Copy is hidden", async ({ page }) => {
		await page.goto("/system/agents/");
		await expect(page.getByText("Copy", { exact: true })).toBeHidden();

		await page.getByRole("link", { name: ".steering/release.md" }).click();

		await expect(page).toHaveURL(/\/release\/$/);
		await expect(page.locator("pre")).toContainText("# Release");
	});
});
