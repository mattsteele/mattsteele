import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

const SITE_URL = "https://mattsteele.dev";

/** The address of every exported page, such as "/system/icons/". */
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
