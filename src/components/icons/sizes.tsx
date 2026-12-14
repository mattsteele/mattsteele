import { Icon } from "@/components/icon";
import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";

const SIZES = [
	{ size: 16, className: "size-4" },
	{ size: 20, className: "size-5" },
	{ size: 24, className: "size-6" },
	{ size: 32, className: "size-8" },
	{ size: 48, className: "size-12" },
];

export function Sizes() {
	return (
		<SystemSection id="sizes" className="flex flex-col gap-6">
			<SystemHeading title="Sizes" note="stroke stays 1.5 px at every size" />
			<ul className="flex flex-wrap items-end gap-x-6 gap-y-8 md:gap-10">
				{SIZES.map(({ size, className }) => (
					<li key={size} className="flex flex-col items-center gap-3">
						<Icon name="docs" className={className} />
						<span className="font-mono text-caption text-text-muted">
							{size} px
						</span>
					</li>
				))}
			</ul>
		</SystemSection>
	);
}
