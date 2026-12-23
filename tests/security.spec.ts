import { expect, test } from "@playwright/test";

test("sends the security headers", async ({ request }) => {
	const headers = (await request.get("/")).headers();

	expect(headers).toMatchObject({
		"x-frame-options": "DENY",
		"x-content-type-options": "nosniff",
		"referrer-policy": "strict-origin-when-cross-origin",
	});
	expect(headers["strict-transport-security"]).toContain("preload");
	expect(headers["content-security-policy"]).toContain(
		"frame-ancestors 'none'",
	);
});

test("blocks an inline script that isn't ours", async ({ page }) => {
	await page.route("/", async (route) => {
		const response = await route.fetch();
		const body = (await response.text()).replace(
			"</body>",
			"<script>document.documentElement.dataset.injected = 'yes'</script></body>",
		);
		await route.fulfill({ response, body });
	});

	await page.goto("/", { waitUntil: "networkidle" });

	await expect(page.locator("html")).not.toHaveAttribute("data-injected");
	await page.unrouteAll({ behavior: "ignoreErrors" });
});

test("analytics stays off everywhere but the live site", async ({ page }) => {
	const hosts = new Set<string>();
	page.on("request", (request) => hosts.add(new URL(request.url()).hostname));

	await page.goto("/", { waitUntil: "networkidle" });

	expect([...hosts]).toEqual(["localhost"]);
});
