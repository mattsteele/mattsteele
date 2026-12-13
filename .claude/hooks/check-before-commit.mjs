// Claude Code PreToolUse hook: checks the message format (see AGENTS.md) and
// runs `npm run check` before any git commit.
// Exit code 2 blocks the commit and shows the output to Claude.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const SUBJECT =
	/^(?:feat|fix|chore|docs|refactor|style|test|perf|build|ci|revert)\([a-z\d-]+\): [A-Z].*[^.\s]$/;
const MAX_LENGTH = 72;

function block(reason) {
	console.error(`Commit blocked: ${reason}`);
	process.exit(2);
}

const { tool_input: input } = JSON.parse(readFileSync(0, "utf8"));
const command = input?.command ?? "";
const commit = command.match(
	/(?:^|[\n;|&(])\s*git\b[^\n;|&]*?\scommit\b([\s\S]*)/,
);

if (commit) {
	const args = commit[1];
	const messages = [...args.matchAll(/\s-[a-z]*m\s+(["'])([\s\S]*?)\1/g)];
	const subject = messages[0]?.[2] ?? "";
	const keepsMessage = /\s--no-edit\b/.test(args) && messages.length === 0;

	if (
		!keepsMessage &&
		(messages.length !== 1 ||
			!SUBJECT.test(subject) ||
			subject.includes("\n") ||
			subject.length > MAX_LENGTH)
	) {
		block(
			`use one -m "type(scope): Message" with a conventional type, a capital letter, no period, no body and at most ${MAX_LENGTH} characters.`,
		);
	}

	const result = spawnSync("npm", ["run", "check"], {
		cwd: process.env.CLAUDE_PROJECT_DIR,
		encoding: "utf8",
	});

	if (result.status !== 0) {
		const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
		block(`npm run check failed.\n${output.slice(-4000)}`);
	}
}
