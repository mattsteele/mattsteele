import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
	await page.goto("/");
});

test("headings are in order", async ({ page }) => {
	const headings = page.getByRole("main").getByRole("heading");
	const levels = await headings.evaluateAll((elements) =>
		elements.map(({ tagName }) => tagName),
	);

	expect(levels).toEqual([
		"H1",
		"H2",
		"H3",
		"H3",
		"H3",
		"H3",
		"H2",
		"H3",
		"H3",
		"H3",
		"H2",
	]);
	await expect(headings.first()).toHaveText("Matt Steele");
});

test("links lead to the right pages", async ({ page }) => {
	const links = [
		["See how I work", "/work/"],
		["About + career", "/about/"],
		["The full story", "/about/"],
		["All work", "/work/"],
		["How I steer AI across a design system case study", "/work/steering-ai/"],
		["The design system behind this site design system", "/system/"],
		["How this site is steered steering files", "/system/agents/"],
	] as const;

	for (const [name, href] of links) {
		await expect(
			page.getByRole("main").getByRole("link", { name, exact: true }),
		).toHaveAttribute("href", href);
	}
});

test("the diagram is one described image", async ({ page }) => {
	await expect(
		page.getByRole("img", { name: /^A design system stacks up from tokens/ }),
	).toBeVisible();
});

test("the hero fades up, unless reduced motion is on", async ({ page }) => {
	const hero = page.getByRole("main").locator("section > div").first();

	await expect(hero).toHaveCSS("animation-name", "fade-up");
	await page.emulateMedia({ reducedMotion: "reduce" });
	await expect(hero).toHaveCSS("animation-name", "none");
});
