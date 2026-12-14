// Opens the icon download in the last build with the unzip command, because we
// write the zip format ourselves (src/lib/zip.ts). Every icon has to be in it.
import { execFileSync } from "node:child_process";
import { ICON_NAMES, toSvg } from "../src/lib/icons.ts";

const ZIP = "dist/system/icons/mattsteele-icons.zip";

const unzip = (...options) =>
	execFileSync("unzip", options, { encoding: "utf8" });

// Fails by itself when the zip is damaged.
unzip("-tq", ZIP);

const names = unzip("-Z1", ZIP).trim().split("\n").join();
// Every file in order, so this also checks each one's contents.
const contents = unzip("-p", ZIP);

if (
	names !== ICON_NAMES.map((name) => `${name}.svg`).join() ||
	contents !== ICON_NAMES.map(toSvg).join("")
) {
	console.error(`${ZIP} doesn't match the icons in src/lib/icons.ts.`);
	process.exit(1);
}

console.log(`${ICON_NAMES.length} icons in the zip.`);
