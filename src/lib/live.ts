/** True when Cloudflare builds the live site. Import in server code only. */
export const IS_LIVE = process.env.CF_PAGES_BRANCH === "main";
