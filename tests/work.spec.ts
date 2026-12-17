import { expect, test } from "@playwright/test";

const OLD_PROJECTS = [
	"aces-editors",
	"fly-brothers",
	"orea",
	"united-slings",
	"white-weddle",
];

test.beforeEach(async ({ page }) => {
	await page.goto("/work/");
});

test("headings are in order", async ({ page }) => {
	const levels = await page
		.getByRole("main")
		.getByRole("heading")
		.evaluateAll((elements) =>
			elements.map(({ tagName }) => tagName).join(" "),
		);

	expect(levels).toBe("H1 H2 H2 H3 H3 H3 H3 H2 H2 H2 H3 H3 H2");
});

test("the whole card can be clicked", async ({ page }) => {
	await page
		.getByText("The AGENTS.md and conventions behind this site.")
		.click({ force: true });
	await expect(page).toHaveURL(/\/system\/agents\/$/);
});

test("links lead to the right pages", async ({ page }) => {
	const links = [
		["Steering files", "/system/agents/"],
		["The system", "/system/"],
	] as const;

	for (const [name, href] of links) {
		await expect(
			page.getByRole("main").getByRole("link", { name, exact: true }),
		).toHaveAttribute("href", href);
	}
});

test("the diagram is one described image, in order at every size", async ({
	page,
}) => {
	const diagram = page.getByRole("img", { name: /^The method:/ });
	const review = diagram.getByText("Team review");
	const release = diagram.getByText("Monthly release");

	await expect(diagram).toBeVisible();
	const wide = [await review.boundingBox(), await release.boundingBox()];
	expect(wide[0]!.x).toBeLessThan(wide[1]!.x);

	await page.setViewportSize({ width: 390, height: 844 });
	const phone = [await review.boundingBox(), await release.boundingBox()];
	expect(phone[0]!.y).toBeLessThan(phone[1]!.y);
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
