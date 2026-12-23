import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// Static export to dist/, the folder the Cloudflare Pages project serves.
	output: "export",
	distDir: "dist",
	trailingSlash: true,
	// A static export has no server to resize images. Resize them by hand.
	images: { unoptimized: true },
	// AGENTS.md is written by hand, so Next.js must not add its own blocks.
	// agentUpgrade is on by default; false opts out of it.
	agentRules: false,
	experimental: { agentUpgrade: false },
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
};

export default nextConfig;
