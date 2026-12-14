import { Construction } from "@/components/icons/construction";
import { IconSet } from "@/components/icons/icon-set";
import { IconsIntro } from "@/components/icons/icons-intro";
import { Sizes } from "@/components/icons/sizes";
import { Usage } from "@/components/icons/usage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "Icons",
	description:
		"A small set Claude drew for this site, with the same rules I use for icon systems at work: one grid, one stroke, one way to color them.",
	path: "/system/icons/",
});

export default function IconsPage() {
	return (
		<>
			<IconsIntro />
			<IconSet />
			<Construction />
			<Sizes />
			<Usage />
		</>
	);
}
