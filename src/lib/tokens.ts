import { readFileSync } from "node:fs";

/**
 * The token file, read once at build time, so /system always shows what the
 * site really uses. Import it in server components only.
 */
const css = readFileSync("src/app/globals.css", "utf8");

/** The shades in the token file, such as { name: "slate", shades: ["100"] }. */
export const RAMPS = ["slate", "rose"].map((name) => ({
	name,
	shades: [...css.matchAll(new RegExp(`^\\t--${name}-(\\d+):`, "gm"))].map(
		([, shade]) => shade!,
	),
}));

/** Colors with a purpose. "transparent" and "current" are only keywords. */
export const COLOR_TOKEN_COUNT = [
	...css.matchAll(/^\t--color-(?!transparent|current)[\w-]+:/gm),
].length;

/** The value of one token, such as getToken("--duration-sm"). */
export function getToken(name: string) {
	const value = css.match(new RegExp(`^\\t${name}:\\s*([^;]+);`, "m"))?.[1];
	if (!value) throw new Error(`${name} is not in the token file`);
	return value;
}
