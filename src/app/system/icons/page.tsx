import type { Metadata } from "next";
import { IconSet } from "@/components/icons/icon-set";
import { IconsIntro } from "@/components/icons/icons-intro";

export const metadata: Metadata = { title: "Icons" };

export default function IconsPage() {
	return (
		<>
			<IconsIntro />
			<IconSet />
		</>
	);
}
