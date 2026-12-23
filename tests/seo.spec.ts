import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

const SITE_URL = "https://mattsteele.dev";

/** The address of every exported page, such as "/system/agents/". */
const PATHS = readdirSync("dist", { recursive: true, encoding: "utf8" })
	.filter((file) => /(?:^|\/)index\.html$/.test(file))
	.filter((file) => !/^(?:404|_not-found)\//.test(file))
	.map((file) => `/${file.replace(/index\.html$/, "")}`);

test("the sitemap lists every page once", async ({ request }) => {
	const sitemap = await (await request.get("/sitemap.xml")).text();
	const urls = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(
		([, url]) => url,
	);

	expect(urls.toSorted()).toEqual(
		PATHS.map((path) => `${SITE_URL}${path}`).toSorted(),
	);
});

test("robots.txt allows every page and points to the sitemap", async ({
	request,
}) => {
	const robots = await (await request.get("/robots.txt")).text();

	expect(robots).toContain("Allow: /");
	expect(robots).not.toContain("Disallow");
	expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
});

test("v9's sitemap redirects to the new one", async ({ request }) => {
	for (const path of ["/sitemap-index.xml", "/sitemap-0.xml"]) {
		const response = await request.get(path, { maxRedirects: 0 });
		expect(response.status(), path).toBe(301);
		expect(response.headers().location, path).toBe("/sitemap.xml");
	}
});

test("every page has its own title, description and share tags", async ({
	page,
	request,
}) => {
	const seen = { titles: new Set(), descriptions: new Set() };

	for (const path of PATHS) {
		await page.goto(path);
		const content = (name: string) =>
			page.locator(`meta[property="${name}"], meta[name="${name}"]`);
		const title = await page.title();
		const description = await content("description").getAttribute("content");

		expect(title, path).toContain("Matt Steele");
		expect(description!.length, path).toBeGreaterThan(50);
		expect(description!.length, path).toBeLessThanOrEqual(160);
		seen.titles.add(title);
		seen.descriptions.add(description);

		await expect(content("og:title")).toHaveAttribute("content", title);
		await expect(content("og:description")).toHaveAttribute(
			"content",
			description!,
		);
		await expect(content("twitter:card")).toHaveAttribute(
			"content",
			"summary_large_image",
		);
		for (const address of [
			page.locator("link[rel=canonical]"),
			content("og:url"),
		]) {
			const url = await address.evaluate(
				(element) =>
					element.getAttribute("href") ?? element.getAttribute("content"),
			);
			expect(new URL(url!).href, path).toBe(`${SITE_URL}${path}`);
		}

		const image = await content("og:image").getAttribute("content");
		const response = await request.get(new URL(image!).pathname);
		expect(response.headers()["content-type"], path).toBe("image/png");
	}

	expect(seen.titles.size).toBe(PATHS.length);
	expect(seen.descriptions.size).toBe(PATHS.length);
});

test("an address without its trailing slash still works", async ({
	request,
}) => {
	for (const path of PATHS.filter((path) => path !== "/")) {
		const response = await request.get(path.slice(0, -1), { maxRedirects: 0 });
		expect(response.status(), path).toBe(308);
		expect(response.headers().location, path).toBe(path);
	}
});

test("the favicon files are linked and exist", async ({ page, request }) => {
	await page.goto("/");
	await expect(
		page.locator('link[rel="icon"][type="image/svg+xml"]'),
	).toHaveAttribute("href", "/favicon/icon.svg");
	const manifest = await page
		.locator('link[rel="manifest"]')
		.getAttribute("href");
	const { icons } = await (await request.get(manifest!)).json();
	const files = [
		"/favicon.ico",
		"/favicon/icon.svg",
		"/favicon/apple-touch-icon.png",
		...icons.map((icon: { src: string }) => icon.src),
	];
	for (const file of files) {
		expect((await request.get(file)).ok(), file).toBe(true);
	}
});
