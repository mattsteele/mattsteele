import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const LABELS = ["Work", "About", "System", "Résumé"];
const PHONE = { width: 390, height: 844 };

const mainNav = (page: Page) => page.getByRole("navigation", { name: "Main" });
const menuButton = (page: Page) => page.getByRole("button", { name: "Menu" });

test("the skip link comes first and leads to the content", async ({
	page,
	browserName,
}) => {
	await page.goto("/");
	const skipLink = page.getByRole("link", { name: "Skip to content" });

	// Safari on a Mac only tabs to links with Option held.
	const isSafari = browserName === "webkit" && process.platform === "darwin";
	await page.keyboard.press(isSafari ? "Alt+Tab" : "Tab");

	await expect(skipLink).toBeFocused();
	expect((await skipLink.boundingBox())?.height).toBeGreaterThanOrEqual(44);

	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/#main$/);
	await expect(skipLink).not.toBeFocused();
});

test("the home link's name includes its visible text", async ({ page }) => {
	await page.goto("/work/");
	await page.getByRole("link", { name: "mattsteele.dev home" }).click();
	await expect(page).toHaveURL(/:\d+\/$/);
});

test("the logo icon turns to the accent on hover and focus", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/work/");
	const link = page.getByRole("link", { name: "mattsteele.dev home" });
	const icon = link.locator("svg");
	const accent = await page
		.getByText("~/work", { exact: true })
		.evaluate((element) => getComputedStyle(element).color);

	await expect(icon).not.toHaveCSS("color", accent);
	await link.hover();
	await expect(icon).toHaveCSS("color", accent);
	await page.mouse.move(0, 400);
	await expect(icon).not.toHaveCSS("color", accent);
	// A key press first, so the focus counts as keyboard focus in every browser.
	await page.keyboard.press("Shift");
	await link.focus();
	await expect(icon).toHaveCSS("color", accent);
});

test("marks the current page, and only that one", async ({ page }) => {
	await page.goto("/about/");
	const current = mainNav(page).locator("[aria-current]");

	await expect(current).toHaveText("About");
	await expect(current).toHaveAttribute("aria-current", "page");

	await mainNav(page).getByRole("link", { name: "Work" }).click();
	await expect(page).toHaveURL(/\/work\/$/);
	await expect(current).toHaveText("Work");
});

test("marks the parent section on a deeper page", async ({ page }) => {
	await page.goto("/system/agents/");
	const current = mainNav(page).locator("[aria-current]");

	await expect(current).toHaveText("System");
	await expect(current).toHaveAttribute("aria-current", "true");
});

test("content is 1200 px wide and centered", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 800 });
	await page.goto("/work/");

	const heading = page.getByRole("heading", { level: 1 });
	expect((await heading.boundingBox())?.x).toBe(120);
	const home = page.getByRole("link", { name: "mattsteele.dev home" });
	expect((await home.boundingBox())?.x).toBe(120);
});

test("shows links on wide screens and the menu on phones", async ({ page }) => {
	await page.goto("/");
	await expect(mainNav(page).getByRole("link")).toHaveText(LABELS);
	await expect(menuButton(page)).toBeHidden();

	await page.setViewportSize(PHONE);
	await expect(mainNav(page)).toBeHidden();
	await expect(menuButton(page)).toBeVisible();
});

test.describe("phone menu", () => {
	test.use({ viewport: PHONE });

	test("opens under the header with large targets", async ({ page }) => {
		await page.goto("/");
		await menuButton(page).press("Enter");

		const links = mainNav(page).getByRole("link");
		await expect(links).toHaveText(LABELS);
		for (const link of await links.all()) {
			expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
		}

		const header = await page.getByRole("banner").boundingBox();
		const menu = await mainNav(page).boundingBox();
		expect(menu).toMatchObject({ x: 0, width: PHONE.width });
		// The menu's top border covers the header's bottom border.
		expect(menu!.y).toBe(header!.height - 1);
	});

	test("closes with Escape and returns focus", async ({ page }) => {
		await page.goto("/");
		await menuButton(page).press("Enter");
		await mainNav(page).getByRole("link", { name: "About" }).focus();

		await page.keyboard.press("Escape");

		await expect(mainNav(page)).toBeHidden();
		await expect(menuButton(page)).toBeFocused();
	});

	test("closes with the button or a tap outside", async ({ page }) => {
		await page.goto("/");

		await menuButton(page).click();
		await expect(mainNav(page)).toBeVisible();
		await menuButton(page).click();
		await expect(mainNav(page)).toBeHidden();

		await menuButton(page).click();
		await page.mouse.click(PHONE.width / 2, PHONE.height - 20);
		await expect(mainNav(page)).toBeHidden();
	});

	test("closes after choosing a link", async ({ page }) => {
		await page.goto("/");
		await menuButton(page).click();
		await mainNav(page).getByRole("link", { name: "Résumé" }).click();

		await expect(page).toHaveURL(/\/resume\/$/);
		await expect(mainNav(page)).toBeHidden();
	});

	for (const colorScheme of ["light", "dark"] as const) {
		test(`has no axe issues when open in ${colorScheme}`, async ({ page }) => {
			await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
			await page.goto("/about/");
			await menuButton(page).click();
			await expect(mainNav(page)).toBeVisible();

			const { violations } = await new AxeBuilder({ page }).analyze();

			expect(violations).toEqual([]);
		});
	}

	test.describe("without JavaScript", () => {
		test.use({ javaScriptEnabled: false });

		test("still opens and navigates", async ({ page }) => {
			await page.goto("/");
			await menuButton(page).click();
			await mainNav(page).getByRole("link", { name: "Work" }).click();
			await expect(page).toHaveURL(/\/work\/$/);
		});
	});
});
