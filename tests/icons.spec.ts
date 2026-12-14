import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";
import { ICON_NAMES, ICONS, toSvg } from "../src/lib/icons";

test("every icon follows the construction rules", async ({ page }) => {
	for (const name of ICON_NAMES) {
		const path = ICONS[name];
		const offGrid = (path.match(/\d+\.?\d*|\.\d+/g) ?? []).filter(
			(value) => !Number.isInteger(Number(value) * 2),
		);
		expect(offGrid, `${name}: points between half pixels`).toEqual([]);

		await page.setContent(`<svg viewBox="0 0 24 24"><path d="${path}"/></svg>`);
		const edges = await page.locator("path").evaluate((element) => {
			const { x, y, width, height } = (element as SVGPathElement).getBBox();
			return [x, y, x + width, y + height];
		});
		const halfStroke = 0.75;
		const [left, top, right, bottom] = edges as [
			number,
			number,
			number,
			number,
		];
		const inside =
			Math.min(left, top) - halfStroke >= 2 &&
			Math.max(right, bottom) + halfStroke <= 22;
		expect(inside, `${name}: inside the live area (${edges})`).toBe(true);
	}
});

test("each tile copies its SVG and says so", async ({ page }) => {
	await page.goto("/system/icons/");
	// Stands in for the clipboard, which tests can't read in every browser.
	await page.evaluate(() => {
		Object.defineProperty(navigator, "clipboard", {
			value: {
				writeText: async (text: string) => {
					document.documentElement.dataset.copied = text;
				},
			},
		});
	});
	const tiles = page.locator("#set").getByRole("button");
	await expect(tiles).toHaveCount(ICON_NAMES.length);

	for (const name of ICON_NAMES) {
		const tile = page.getByRole("button", {
			name: `Copy the ${name} icon as SVG`,
		});
		await tile.press("Enter");

		await expect(page.getByRole("status")).toHaveText(`Copied: ${name}`);
		await expect(page.locator("html")).toHaveAttribute(
			"data-copied",
			toSvg(name),
		);
	}
	await expect(page.getByRole("status")).toBeEmpty();
});

test("says when copying fails", async ({ page }) => {
	await page.goto("/system/icons/");
	await page.evaluate(() => {
		Object.defineProperty(navigator, "clipboard", {
			value: { writeText: () => Promise.reject(new Error("Blocked")) },
		});
	});

	await page.getByRole("button", { name: "Copy the moon icon" }).click();

	await expect(page.getByRole("status")).toHaveText("Couldn't copy: moon");
});

test("the stroke stays 1.5 px at every size", async ({ page }) => {
	await page.goto("/system/icons/");
	const sizes = page.locator("#sizes li");

	await expect(sizes).toHaveText(["16 px", "20 px", "24 px", "32 px", "48 px"]);
	for (const item of await sizes.all()) {
		const icon = item.locator("svg");
		const box = await icon.boundingBox();
		expect(`${box?.width} px`).toBe(await item.textContent());
		await expect(icon.locator("path")).toHaveCSS(
			"vector-effect",
			"non-scaling-stroke",
		);
		await expect(icon.locator("path")).toHaveCSS("stroke-width", "1.5px");
	}
});

test("the download has every icon", async ({ page }, testInfo) => {
	await page.goto("/system/icons/");
	const download = page.waitForEvent("download");
	await page.getByRole("link", { name: "Download all (.zip)" }).click();
	const zip = testInfo.outputPath("icons.zip");
	await (await download).saveAs(zip);

	const unzip = (...options: string[]) =>
		execFileSync("unzip", options, { encoding: "utf8" });

	expect(unzip("-Z1", zip).trim().split("\n")).toEqual(
		ICON_NAMES.map((name) => `${name}.svg`),
	);
	// Every file in order, so this also checks each one's contents.
	expect(unzip("-p", zip)).toBe(ICON_NAMES.map(toSvg).join(""));
});

test.describe("without JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("the icons stay, and the copy buttons go", async ({ page }) => {
		await page.goto("/system/icons/");
		const set = page.locator("#set");

		await expect(set.getByText("moon", { exact: true })).toBeVisible();
		await expect(set.getByRole("button")).toHaveCount(0);
		await expect(set.getByText("each tile copies its SVG")).toBeHidden();
	});
});
