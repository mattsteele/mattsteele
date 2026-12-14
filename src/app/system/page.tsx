import { Changelog } from "@/components/system/changelog";
import { Color } from "@/components/system/color";
import { ComponentList } from "@/components/system/component-list";
import { EarlierVersions } from "@/components/system/earlier-versions";
import { MoreInTheSystem } from "@/components/system/more-in-the-system";
import { Motion } from "@/components/system/motion";
import { Quality } from "@/components/system/quality";
import { SystemIntro } from "@/components/system/system-intro";
import { TypeAndSpacing } from "@/components/system/type-and-spacing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "System",
	description:
		"The design system behind this site: tokens, type, spacing and components, versioned and released the way I work on systems every day.",
	path: "/system/",
});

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
