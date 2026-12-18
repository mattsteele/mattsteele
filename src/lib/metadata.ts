import type { Metadata } from "next";
import shareImage from "@/assets/share.png";

const SITE_NAME = "Matt Steele";

type PageInfo = {
	/** Leave out on Home. */
	title?: string;
	description: string;
	/** The page's address, such as "/work/". */
	path: string;
};

/** The title, description, address and share preview of a page. */
export function pageMetadata({ title, description, path }: PageInfo): Metadata {
	const fullTitle = title
		? `${title} | ${SITE_NAME}`
		: `${SITE_NAME} | Senior Software Engineer`;

	return {
		title: { absolute: fullTitle },
		description,
		alternates: { canonical: path },
		openGraph: {
			type: "website",
			siteName: SITE_NAME,
			title: fullTitle,
			description,
			url: path,
			images: {
				url: shareImage.src,
				width: shareImage.width,
				height: shareImage.height,
				alt: "The rose terminal tile and Matt Steele, Senior Software Engineer, above a ladder of steps from rose to slate",
			},
		},
		twitter: { card: "summary_large_image" },
	};
}
