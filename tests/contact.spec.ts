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
		).toHaveAttribute("href", "https://www.linkedin.com/in/mattsteeledev");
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

test("the button fill moves without new graphics layers", async ({
	page,
	browserName,
}) => {
	test.skip(browserName !== "chromium", "Only Chromium reports its layers");
	await page.goto("/");
	// Slow the fill down, so it is still moving when the layers are counted.
	await page.evaluate(() =>
		document.documentElement.style.setProperty(
			"--default-transition-duration",
			"3s",
		),
	);

	let layerCount = 0;
	const devtools = await page.context().newCDPSession(page);
	devtools.on("LayerTree.layerTreeDidChange", ({ layers }) => {
		if (layers) layerCount = layers.length;
	});
	await devtools.send("DOM.enable");
	await devtools.send("LayerTree.enable");

	const links = page.getByRole("region", { name: "Contact" }).getByRole("link");

	for (const link of await links.all()) {
		await link.scrollIntoViewIfNeeded();
		await page.mouse.move(0, 0);
		await expect
			.poll(() => link.evaluate((element) => element.getAnimations().length))
			.toBe(0);
		await expect.poll(() => layerCount).toBeGreaterThan(0);
		const atRest = layerCount;

		await link.hover();
		const moving = await link.evaluate(async (element) => {
			// Two frames, so the browser has drawn the change.
			await new Promise((done) =>
				requestAnimationFrame(() => requestAnimationFrame(done)),
			);
			return element.getAnimations({ subtree: true }).length;
		});

		expect(moving).toBeGreaterThan(0);
		expect(layerCount).toBe(atRest);
	}
});
