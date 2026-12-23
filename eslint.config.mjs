import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";

export default defineConfig([
	...nextVitals,
	...nextTs,
	eslintConfigPrettier,
	globalIgnores([
		".next/**",
		"dist/**",
		".wrangler/**",
		"design/**",
		"next-env.d.ts",
	]),
]);
