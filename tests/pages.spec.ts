import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Add every new page here.
const PAGES = [
	{ name: "home", path: "/", status: 200 },
	{ name: "work", path: "/work/", status: 200 },
	{ name: "about", path: "/about/", status: 200 },
	{ name: "notes", path: "/notes/", status: 200 },
	{ name: "system", path: "/system/", status: 200 },
	{ name: "case study", path: "/work/steering-ai/", status: 200 },
	{ name: "icons", path: "/system/icons/", status: 200 },
	{ name: "steering files", path: "/system/agents/", status: 200 },
	...["north-star", "tokens", "components", "content", "release"].map(
		(file) => ({
			name: `steering file ${file}`,
			path: `/system/agents/${file}/`,
			status: 200,
		}),
	),
	{ name: "resume", path: "/resume/", status: 200 },
	{ name: "404", path: "/no-such-page/", status: 404 },
];
const THEMES = ["light", "dark"] as const;

for (const { name, path, status } of PAGES) {
	test(`${name}: loads without console errors`, async ({ page }) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		page.on("console", (message) => {
			// Browsers log the 404 page's own status as an error.
			const isStatus = message.text().startsWith("Failed to load resource");
			if (message.type() === "error" && !isStatus) errors.push(message.text());
		});

		const response = await page.goto(path, { waitUntil: "networkidle" });

		expect(response?.status()).toBe(status);
		expect(errors).toEqual([]);
	});

	test(`${name}: fits a 320 px screen`, async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 640 });
		await page.goto(path);

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth,
		);

		expect(overflow).toBeLessThanOrEqual(0);
	});

	for (const colorScheme of THEMES) {
		test(`${name}: has no axe issues in ${colorScheme}`, async ({ page }) => {
			await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
			await page.goto(path);

			const { violations } = await new AxeBuilder({ page }).analyze();

			expect(violations).toEqual([]);
		});
	}
}
