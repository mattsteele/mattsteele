import { expect, test } from "@playwright/test";

const OLD_PROJECTS = [
	"aces-editors",
	"fly-brothers",
	"orea",
	"united-slings",
	"white-weddle",
];

test("headings are in order", async ({ page }) => {
	await page.goto("/work/");
	const levels = await page
		.getByRole("main")
		.getByRole("heading")
		.evaluateAll((elements) =>
			elements.map(({ tagName }) => tagName).join(" "),
		);

	expect(levels).toBe("H1 H2 H2 H3 H3 H3 H2 H3 H3 H3 H3 H2");
});

test("links lead to the right pages", async ({ page }) => {
	await page.goto("/work/");
	const links = [
		["Read the case study", "/work/steering-ai/"],
		["All notes", "/notes/"],
		["Documentation is part of the product", "/notes/"],
		["The system", "/system/"],
		["Icons", "/system/icons/"],
		["Steering files", "/system/agents/"],
		["Source on GitHub", "https://github.com/mattsteele"],
	] as const;

	for (const [name, href] of links) {
		await expect(
			page.getByRole("main").getByRole("link", { name, exact: true }),
		).toHaveAttribute("href", href);
	}
});

test("the whole card can be clicked", async ({ page }) => {
	await page.goto("/work/");
	await page
		.getByText("24 icons on one grid, with construction rules.")
		.click({ force: true });
	await expect(page).toHaveURL(/\/system\/icons\/$/);
});

test("the diagram is one described image", async ({ page }) => {
	await page.goto("/work/");
	await expect(page.getByRole("img", { name: /^The loop:/ })).toBeVisible();
});

test("old project pages redirect to earlier work", async ({
	page,
	request,
}) => {
	for (const project of OLD_PROJECTS) {
		for (const path of [`/work/${project}`, `/work/${project}/`]) {
			const response = await request.get(path, { maxRedirects: 0 });
			expect(response.status(), path).toBe(301);
			expect(response.headers().location, path).toBe("/work/#earlier-work");
		}
	}

	await page.goto("/work/orea/");
	await expect(page).toHaveURL(/\/work\/#earlier-work$/);
	await expect(
		page.getByRole("heading", { name: "Earlier work" }),
	).toBeInViewport();
});
