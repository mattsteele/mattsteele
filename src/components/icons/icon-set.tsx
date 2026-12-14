import { IconTiles } from "@/components/icons/icon-tiles";
import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";

export function IconSet() {
	return (
		<SystemSection id="set" className="flex flex-col gap-6">
			<SystemHeading
				title="The set"
				note={<span className="noscript:hidden">each tile copies its SVG</span>}
			/>
			<IconTiles />
		</SystemSection>
	);
}
