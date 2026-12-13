import { expect, test } from "@playwright/test";

test("the contact band is on every page, after the content", async ({
	page,
}) => {
	for (const path of ["/", "/about/", "/no-such-page/"]) {
		await page.goto(path);
		const contact = page.getByRole("region", { name: "Contact" });

		await expect(
			contact.getByRole("heading", { level: 2, name: "Let's talk" }),
		).toBeVisible();
		await expect(
			contact.getByRole("link", { name: "Email me", exact: true }),
		).toHaveAttribute("href", "mailto:mattsteele@outlook.com");
		await expect(
			contact.getByRole("link", { name: "LinkedIn", exact: true }),
		).toHaveAttribute("href", "https://www.linkedin.com/in/mattwsteele");
	}
});

test("the buttons are 48 px tall with a visible focus ring", async ({
	page,
}) => {
	await page.goto("/");
	const links = page.getByRole("region", { name: "Contact" }).getByRole("link");

	for (const link of await links.all()) {
		await link.press("Shift");
		await expect(link).toHaveCSS("outline-style", "solid");
		await expect(link).toHaveCSS("outline-offset", "2px");
		expect((await link.boundingBox())?.height).toBe(48);
	}
});
