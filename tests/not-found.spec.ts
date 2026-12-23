import { expect, test } from "@playwright/test";

test("a missing page leads back to the real ones", async ({ page }) => {
	const response = await page.goto("/no-such-page/");

	expect(response?.status()).toBe(404);
	await expect(page).toHaveTitle("Page not found | Matt Steele");
	await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
		"content",
		/noindex/,
	);
	await expect(page.getByRole("heading", { level: 1 })).toHaveText(
		"Page not found",
	);

	const links = page
		.getByRole("navigation", { name: "Pages" })
		.getByRole("link");
	await expect(links).toHaveText([
		/^Home/,
		/^Work/,
		/^About/,
		/^System/,
		/^Résumé/,
	]);
	await links.first().press("Enter");
	await expect(page).toHaveURL("/");
});
