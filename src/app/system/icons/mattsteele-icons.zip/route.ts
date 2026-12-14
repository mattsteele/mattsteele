import { ICON_NAMES, toSvg } from "@/lib/icons";
import { createZip } from "@/lib/zip";

export const dynamic = "force-static";

/** Becomes a file in dist/ during the build. */
export function GET() {
	const zip = createZip(
		ICON_NAMES.map((name) => ({ name: `${name}.svg`, text: toSvg(name) })),
	);

	return new Response(new Uint8Array(zip), {
		headers: { "Content-Type": "application/zip" },
	});
}
