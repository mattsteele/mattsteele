// Updates every package to its latest stable release, and Node to the newest
// release of its major version, for the weekly update workflow
// (.github/workflows/update.yml). A new Node major is a manual change to
// .nvmrc. Two holds apply by themselves:
// - TypeScript stays within the range typescript-eslint supports.
// - @types/node stays on the Node major version in .nvmrc.
// Run `npm run check` and `npm test` afterwards; this script only installs.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const npm = (...args) => execFileSync("npm", args, { encoding: "utf8" }).trim();

/** The newest version that matches the range, from the registry. */
function newest(name, range = "latest") {
	const found = JSON.parse(
		npm("view", `${name}@${range}`, "version", "--json"),
	);
	return Array.isArray(found) ? found.at(-1) : found;
}

const nodeMajor = readFileSync(".nvmrc", "utf8").trim().split(".")[0];

// Node: the newest release with the same major version, from nodejs.org.
const releases = await (
	await fetch("https://nodejs.org/dist/index.json")
).json();
const node = releases.find(({ version }) =>
	version.startsWith(`v${nodeMajor}.`),
);
if (!node) throw new Error(`No Node ${nodeMajor} release found`);
writeFileSync(".nvmrc", `${node.version.slice(1)}\n`);
console.log(`node: ${node.version.slice(1)}`);
const HOLDS = {
	typescript: () =>
		newest(
			"typescript",
			npm("view", "typescript-eslint", "peerDependencies.typescript"),
		),
	"@types/node": () => newest("@types/node", `^${nodeMajor}`),
};

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

for (const [field, flag] of [
	["dependencies", "--save-prod"],
	["devDependencies", "--save-dev"],
]) {
	const specs = Object.keys(pkg[field] ?? {}).map(
		(name) => `${name}@^${(HOLDS[name] ?? (() => newest(name)))()}`,
	);
	if (specs.length > 0) {
		console.log(`${field}: ${specs.join(" ")}`);
		execFileSync("npm", ["install", flag, ...specs], { stdio: "inherit" });
	}
}

// Packages that ours depend on, within the ranges they allow.
execFileSync("npm", ["update"], { stdio: "inherit" });
