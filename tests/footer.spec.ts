import { expect, test } from "@playwright/test";
import packageJson from "../package.json" with { type: "json" };

const STEPS = [
	["Work", "/work/"],
	["About", "/about/"],
	["System", "/system/"],
	["Résumé", "/resume/"],
	["GitHub", "https://github.com/mattsteele"],
	["LinkedIn", "https://www.linkedin.com/in/mattsteeledev"],
] as const;

test("the ladder has its six steps in order", async ({ page }) => {
	await page.goto("/");
	const ladder = page.getByRole("navigation", { name: "Footer" });

	await expect(ladder.getByRole("link")).toHaveCount(STEPS.length);
	for (const [index, [name, href]] of STEPS.entries()) {
		const step = ladder.getByRole("link").nth(index);
		await expect(step).toHaveAccessibleName(name);
		await expect(step).toHaveAttribute("href", href);
	}
});

test("a focused step has a white ring inside it", async ({ page }) => {
	await page.goto("/");
	const steps = page
		.getByRole("navigation", { name: "Footer" })
		.getByRole("link");

	for (const step of await steps.all()) {
		await step.press("Shift");
		await expect(step).toHaveCSS("outline-style", "solid");
		await expect(step).toHaveCSS("outline-color", "rgb(255, 255, 255)");
		await expect(step).toHaveCSS("outline-offset", "-8px");
	}
});

test("the colophon shows the version and links to the system page", async ({
	page,
}) => {
	await page.goto("/");
	const footer = page.getByRole("contentinfo");

	await expect(footer).toContainText(
		"Built with Next.js + Tailwind · hosted on Cloudflare",
	);
	await footer
		.getByRole("link", { name: `v${packageJson.version}`, exact: true })
		.click();
	await expect(page).toHaveURL(/\/system\/$/);
});
