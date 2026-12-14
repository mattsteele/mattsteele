import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";

const COMPONENTS = [
	{ name: "Button", tag: "primary · secondary" },
	{ name: "Text link", tag: "inline" },
	{ name: "Nav link", tag: "default · active" },
	{ name: "Icon button", tag: "theme toggle" },
	{ name: "Tag", tag: "pill" },
	{ name: "Card", tag: "surface" },
	{ name: "List row", tag: "notes" },
	{ name: "Chapter card", tag: "career" },
	{ name: "Stepped ladder", tag: "signature" },
	{ name: "Contact band", tag: "every page" },
];

export function ComponentList() {
	return (
		<SystemSection id="components" className="flex flex-col gap-6">
			<SystemHeading title="Components" note="in both themes" />
			<ul className="grid gap-3 md:grid-cols-2">
				{COMPONENTS.map(({ name, tag }) => (
					<li
						key={name}
						className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-lg border border-border bg-surface px-6 py-5"
					>
						<span className="text-ui">{name}</span>
						<span className="font-mono text-caption text-text-muted">
							{tag}
						</span>
					</li>
				))}
			</ul>
		</SystemSection>
	);
}
