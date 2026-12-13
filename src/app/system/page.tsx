import type { Metadata } from "next";
import { Color } from "@/components/system/color";
import { ComponentList } from "@/components/system/component-list";
import { MoreInTheSystem } from "@/components/system/more-in-the-system";
import { Motion } from "@/components/system/motion";
import { SystemIntro } from "@/components/system/system-intro";
import { TypeAndSpacing } from "@/components/system/type-and-spacing";

export const metadata: Metadata = { title: "System" };

export default function SystemPage() {
	return (
		<>
			<SystemIntro />
			<Color />
			<TypeAndSpacing />
			<ComponentList />
			<MoreInTheSystem />
			<Motion />
		</>
	);
}
