import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;
const isCI = Boolean(process.env.CI);

// Tests run against the exported site on Cloudflare's local Pages server, so
// public/_headers and public/_redirects apply. Run `npm run build` first.
export default defineConfig({
	testDir: "./tests",
	// The only snapshot is the LinkedIn text (tests/linkedin.spec.ts).
	snapshotPathTemplate: "docs/{arg}{ext}",
	fullyParallel: true,
	forbidOnly: isCI,
	retries: isCI ? 1 : 0,
	// One worker per core. The default is half, which is one on GitHub.
	workers: isCI ? "100%" : undefined,
	reporter: isCI ? "github" : "list",
	use: {
		baseURL: `http://localhost:${PORT}`,
		trace: "on-first-retry",
	},
	projects: [
		{ name: "chromium", use: devices["Desktop Chrome"] },
		{ name: "firefox", use: devices["Desktop Firefox"] },
		{ name: "webkit", use: devices["Desktop Safari"] },
	],
	webServer: {
		command: `wrangler pages dev dist --port ${PORT}`,
		url: `http://localhost:${PORT}`,
		env: { WRANGLER_SEND_METRICS: "false" },
		reuseExistingServer: false,
	},
});
