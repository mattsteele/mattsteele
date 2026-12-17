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

	expect(levels).toBe("H1 H2 H2 H3 H3 H3 H2");
});

test("the case study link leads to it", async ({ page }) => {
	await page.goto("/work/");
	await expect(
		page.getByRole("main").getByRole("link", { name: "Read the case study" }),
	).toHaveAttribute("href", "/work/steering-ai/");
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
