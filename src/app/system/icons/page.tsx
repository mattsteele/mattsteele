import type { Metadata } from "next";
import { Construction } from "@/components/icons/construction";
import { IconSet } from "@/components/icons/icon-set";
import { IconsIntro } from "@/components/icons/icons-intro";
import { Sizes } from "@/components/icons/sizes";
import { Usage } from "@/components/icons/usage";

export const metadata: Metadata = { title: "Icons" };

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
