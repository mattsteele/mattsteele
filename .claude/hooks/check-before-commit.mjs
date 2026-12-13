// Claude Code PreToolUse hook: runs `npm run check` before any git commit.
// Exit code 2 blocks the commit and shows the output to Claude.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { tool_input: input } = JSON.parse(readFileSync(0, "utf8"));

if (/\bgit\b[^\n;|&]*\scommit\b/.test(input?.command ?? "")) {
	const result = spawnSync("npm", ["run", "check"], {
		cwd: process.env.CLAUDE_PROJECT_DIR,
		encoding: "utf8",
	});

	if (result.status !== 0) {
		const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
		console.error(`Commit blocked: npm run check failed.\n${output.slice(-4000)}`);
		process.exit(2);
	}
}
