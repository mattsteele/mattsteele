import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const css = readFileSync("src/app/globals.css", "utf8");

test.beforeEach(async ({ page }) => {
	await page.goto("/system/");
});

test("headings never skip a level", async ({ page }) => {
	const levels = await page
		.getByRole("main")
		.getByRole("heading")
		.evaluateAll((elements) =>
			elements.map(({ tagName }) => Number(tagName.slice(1))),
		);

	expect(levels[0]).toBe(1);
	expect(levels.filter((level) => level === 1)).toHaveLength(1);
	levels.forEach((level, index) => {
		if (index > 0) expect(level - levels[index - 1]!).toBeLessThanOrEqual(1);
	});
});

test("shows every color in the token file", async ({ page }) => {
	const color = page.locator("#color");

	for (const name of ["slate", "rose"]) {
		const hexes = [
			...css.matchAll(new RegExp(`--${name}-\\d+: #(\\w{6});`, "g")),
		].map(([, hex]) => {
			const [red, green, blue] = [0, 2, 4].map((start) =>
				parseInt(hex!.slice(start, start + 2), 16),
			);
			return `rgb(${red}, ${green}, ${blue})`;
		});
		const swatches = await color
			.locator("ul", {
				has: page.locator(`[style*="--${name}-"]`),
			})
			.locator("[style]")
			.evaluateAll((elements) =>
				elements.map((element) => getComputedStyle(element).backgroundColor),
			);

		expect(hexes.length).toBeGreaterThan(0);
		expect(swatches).toEqual(hexes);
	}

	const tokens = new Set(css.match(/--color-[a-z][\w-]*(?=:)/g));
	tokens.delete("--color-transparent");
	tokens.delete("--color-current");
	await expect(color).toContainText(`${tokens.size} theme tokens`);
});

test("spacing bars are their real size", async ({ page }) => {
	const bars = page.locator("li", { hasText: /^(4|8|16|24|32|48|80|112)$/ });

	await expect(bars).toHaveCount(8);
	for (const bar of await bars.all()) {
		const size = Number(await bar.textContent());
		const box = await bar.locator("span").last().boundingBox();
		expect(box?.width).toBe(size);
	}
});

test("motion samples can be reached by keyboard", async ({ page }) => {
	const samples = page.locator("#motion").getByRole("link");

	await expect(samples).toHaveText([
		"Footer step",
		"Nav link",
		"Button",
		"Secondary",
		"text link",
	]);
	for (const sample of await samples.all()) {
		await sample.press("Shift");
		await expect(sample).toHaveCSS("outline-style", "solid");
	}
});

test("the v9 screenshot follows the theme", async ({ page }) => {
	const image = page.getByRole("img", { name: /^Version 9/ });

	for (const colorScheme of ["light", "dark"] as const) {
		await page.emulateMedia({ colorScheme });
		await expect(image).toHaveCount(1);
		await expect(image).toHaveAttribute(
			"src",
			new RegExp(`site-v9-${colorScheme}`),
		);
	}
});

test("every screenshot loads", async ({ page }) => {
	const images = page.locator("#history").getByRole("img");

	await expect(images).toHaveCount(5);
	for (const image of await images.all()) {
		await image.scrollIntoViewIfNeeded();
		await expect
			.poll(() =>
				image.evaluate((element: HTMLImageElement) => element.naturalWidth),
			)
			.toBeGreaterThan(0);
	}
});

test("the history runs from newest to oldest", async ({ page }) => {
	const entries = page.locator("#history").getByRole("heading", { level: 3 });
	const years = (await entries.allTextContents()).flatMap((text) =>
		(text.match(/\b20\d\d\b/) ?? []).map(Number),
	);

	expect(years.length).toBeGreaterThan(1);
	expect(years).toEqual([...years].sort((a, b) => b - a));
	await expect(page.getByRole("link", { name: "History" })).toHaveAttribute(
		"href",
		"#history",
	);
});

test("the History link scrolls on every click", async ({ page }) => {
	const link = page.getByRole("link", { name: "History" });
	const history = page.locator("#history");
	for (let click = 0; click < 2; click++) {
		await page.evaluate(() => window.scrollTo(0, 0));
		await link.click();
		await expect(history).toBeInViewport();
	}
});

test("the intro links to the steering files", async ({ page }) => {
	await expect(
		page.getByRole("link", { name: "Steering files", exact: true }),
	).toHaveAttribute("href", "/system/agents/");
});

test("the source link points at the site's repo", async ({ page }) => {
	await expect(
		page.getByRole("link", { name: "Source on GitHub" }),
	).toHaveAttribute("href", "https://github.com/mattsteele/mattsteele");
});

test("shows the home page weight measured by the build", async ({ page }) => {
	const errors: string[] = [];
	page.on("console", (message) => {
		if (message.type() === "error") errors.push(message.text());
	});
	const weight = page.locator("#quality dd").nth(2);

	await expect(weight).toHaveText(/^\d+ KB$/);

	// Moving between pages loads the page's data, which has to match.
	const shown = await weight.textContent();
	await page.goto("/");
	await page.getByRole("link", { name: "System", exact: true }).first().click();
	await expect(page).toHaveURL(/\/system\/$/);
	await expect(weight).toHaveText(shown!);
	expect(errors).toEqual([]);
});
