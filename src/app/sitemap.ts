import type { MetadataRoute } from "next";
import { PAGES, SITE_URL } from "@/lib/site";
import { STEERING_FILES } from "@/lib/steering";

export const dynamic = "force-static";

/** Every public page. tests/seo.spec.ts fails if one is missing. */
export default function sitemap(): MetadataRoute.Sitemap {
	const paths = [
		"/",
		...PAGES.map(({ href }) => href),
		"/work/steering-ai/",
		"/system/icons/",
		...STEERING_FILES.map(({ href }) => href),
	];

	return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
