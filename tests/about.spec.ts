import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
	await page.goto("/about/");
});

test("headings are in order", async ({ page }) => {
	const levels = await page
		.getByRole("main")
		.getByRole("heading")
		.evaluateAll((elements) =>
			elements.map(({ tagName }) => tagName).join(" "),
		);

	expect(levels).toBe("H1 H2 H2 H3 H3 H3 H3 H2 H3 H3 H3 H2");
});

test("links lead to the right places", async ({ page }) => {
	const links = [
		["Résumé", "/resume/"],
		["Email me", "mailto:mattsteele@outlook.com"],
		["See the icons", "/system/icons/"],
	] as const;

	for (const [name, href] of links) {
		await expect(
			page.getByRole("main").getByRole("link", { name, exact: true }),
		).toHaveAttribute("href", href);
	}
});

test("the portrait is beside the text, and below it on phones", async ({
	page,
}) => {
	const heading = page.getByRole("heading", { level: 1 });
	const portrait = page.getByText("[Self-portrait, drawn by me]");

	const wide = [await portrait.boundingBox(), await heading.boundingBox()];
	expect(wide[0]!.x + wide[0]!.width).toBeLessThan(wide[1]!.x);

	await page.setViewportSize({ width: 390, height: 844 });
	const phone = [await heading.boundingBox(), await portrait.boundingBox()];
	expect(phone[0]!.y + phone[0]!.height).toBeLessThan(phone[1]!.y);
});
