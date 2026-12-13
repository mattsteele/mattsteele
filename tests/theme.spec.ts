import { expect, test, type Page } from "@playwright/test";

const BACKGROUND = { light: "rgb(255, 255, 255)", dark: "rgb(30, 41, 59)" };
const THEMES = [
	{ system: "light", other: "dark" },
	{ system: "dark", other: "light" },
] as const;

async function expectTheme(page: Page, theme: keyof typeof BACKGROUND) {
	await expect(page.locator("body")).toHaveCSS(
		"background-color",
		BACKGROUND[theme],
	);
}

for (const { system, other } of THEMES) {
	test.describe(`system theme is ${system}`, () => {
		test.use({ colorScheme: system });

		test("follows the system until the toggle is used", async ({ page }) => {
			await page.goto("/");
			await expectTheme(page, system);

			await page
				.getByRole("button", { name: `Switch to ${other} theme` })
				.press("Enter");

			await expectTheme(page, other);
			await expect(
				page.getByRole("button", { name: `Switch to ${system} theme` }),
			).toBeFocused();

			await page.reload();
			await expectTheme(page, other);
		});

		test("sets a saved theme before the body exists", async ({ page }) => {
			await page.addInitScript((theme) => {
				localStorage.setItem("theme", theme);
				new MutationObserver((_, observer) => {
					if (!document.body) return;
					document.documentElement.dataset.firstTheme = getComputedStyle(
						document.documentElement,
					).colorScheme;
					observer.disconnect();
				}).observe(document, { childList: true, subtree: true });
			}, other);

			await page.goto("/");

			await expect(page.locator("html")).toHaveAttribute(
				"data-first-theme",
				other,
			);
		});

		test.describe("without JavaScript", () => {
			test.use({ javaScriptEnabled: false });

			test("follows the system", async ({ page }) => {
				await page.goto("/");
				await expectTheme(page, system);
			});
		});
	});
}

test("the toggle is 44 px with a visible focus ring", async ({ page }) => {
	await page.goto("/");
	const toggle = page.getByRole("button", { name: /^Switch to/ });
	await toggle.press("Shift");

	await expect(toggle).toHaveCSS("outline-style", "solid");
	await expect(toggle).toHaveCSS("outline-width", "2px");
	expect(await toggle.boundingBox()).toMatchObject({ width: 44, height: 44 });
});

test("reduced motion turns transitions off", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/");

	await expect(page.getByRole("button", { name: /^Switch to/ })).toHaveCSS(
		"transition-property",
		"none",
	);
});
