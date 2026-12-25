// Warns when Western Code's copies of the shared parts no longer match this
// repository, the source of truth. Western Code's own check
// (scripts/check-sibling.mjs there) lists those parts, so this runs it from
// there. It warns rather than fails: a change here comes first, and is copied
// there next. Runs where both repositories sit side by side; elsewhere, such
// as GitHub Actions, it skips.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const SIBLING = resolve(process.env.SIBLING_DIR ?? "../westerncode");
const script = join(SIBLING, "scripts/check-sibling.mjs");

if (!existsSync(script)) {
	console.log(`Sibling check skipped: ${SIBLING} not found.`);
	process.exit(0);
}

const result = spawnSync(process.execPath, [script], {
	cwd: SIBLING,
	env: { ...process.env, SIBLING_DIR: process.cwd() },
	encoding: "utf8",
});

if (result.status === 0) {
	console.log("Sibling OK: Western Code matches.");
} else {
	const files = (result.stderr ?? "")
		.split("\n")
		.filter((line) => line.startsWith("Differs"))
		.map((line) => line.replace(/^Differs from mattsteele\.dev: /, "  "));
	console.warn(
		`Warning: Western Code differs from this repository:\n${files.join("\n")}\nCopy the change there before its next commit.`,
	);
}
