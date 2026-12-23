import { existsSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = "http://built-site.test";

/** Opens a page of dist/ in a Playwright page, without a server. */
export async function openBuiltPage(page, path) {
	await page.route(`${ORIGIN}/**`, (route) => {
		const { pathname } = new URL(route.request().url());
		const file = join(
			"dist",
			pathname,
			pathname.endsWith("/") ? "index.html" : "",
		);
		return existsSync(file)
			? route.fulfill({ path: file })
			: route.fulfill({ status: 404 });
	});
	await page.goto(`${ORIGIN}${path}`, { waitUntil: "networkidle" });
	await page.evaluate(() => document.fonts.ready);
}
