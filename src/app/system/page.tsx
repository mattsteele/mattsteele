import type { Metadata } from "next";
import { Changelog } from "@/components/system/changelog";
import { Color } from "@/components/system/color";
import { ComponentList } from "@/components/system/component-list";
import { EarlierVersions } from "@/components/system/earlier-versions";
import { MoreInTheSystem } from "@/components/system/more-in-the-system";
import { Motion } from "@/components/system/motion";
import { Quality } from "@/components/system/quality";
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
			<Quality />
			<Changelog />
			<EarlierVersions />
		</>
	);
}
