import packageJson from "../../package.json";

/** The site's version, such as "v10.0.0". Import it in server components only. */
export const VERSION = `v${packageJson.version}`;
