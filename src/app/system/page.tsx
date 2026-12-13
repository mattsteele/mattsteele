import type { Metadata } from "next";
import { Color } from "@/components/system/color";
import { SystemIntro } from "@/components/system/system-intro";
import { TypeAndSpacing } from "@/components/system/type-and-spacing";

export const metadata: Metadata = { title: "System" };

export default function SystemPage() {
	return (
		<>
			<SystemIntro />
			<Color />
			<TypeAndSpacing />
		</>
	);
}
