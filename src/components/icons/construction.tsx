import type { ReactNode } from "react";
import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";
import { ICONS } from "@/lib/icons";

const RULES: { name: string; text: ReactNode }[] = [
	{ name: "Grid", text: "24 × 24, drawn on whole and half pixels" },
	{
		name: "Live area",
		text: "20 × 20, with 2 px of padding on every side (the rose box)",
	},
	{ name: "Stroke", text: "1.5 px, round caps and joins, no fills" },
	{
		name: "Color",
		text: "currentColor only, so icons follow the text and the theme",
	},
	{
		name: "Names",
		text: (
			<>
				What it shows, not what it does: <code className="font-mono">moon</code>
				, not <code className="font-mono">dark-mode</code>
			</>
		),
	},
];

const GRID_LINES = Array.from(
	{ length: 23 },
	(_, index) => `M${index + 1} 0v24M0 ${index + 1}h24`,
).join("");

export function Construction() {
	return (
		<SystemSection id="construction" className="flex flex-col gap-6">
			<SystemHeading title="Construction" note="shown enlarged" />
			<div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
				{/* Here the stroke grows with the icon, to show how it sits on the grid. */}
				<svg
					viewBox="0 0 24 24"
					fill="none"
					aria-hidden="true"
					className="aspect-square w-full max-w-icon-grid shrink-0 rounded-lg border border-border-medium bg-surface text-text-strong"
				>
					<path
						d={GRID_LINES}
						vectorEffect="non-scaling-stroke"
						className="stroke-border"
					/>
					<rect
						x="2"
						y="2"
						width="20"
						height="20"
						strokeDasharray="4 3"
						vectorEffect="non-scaling-stroke"
						className="stroke-accent-text"
					/>
					<path
						d={ICONS.layers}
						stroke="currentColor"
						strokeWidth={1.5}
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
				<dl className="grow border-t border-border">
					{RULES.map(({ name, text }) => (
						<div
							key={name}
							className="grid gap-x-4 gap-y-1 border-b border-border py-4 md:grid-cols-4"
						>
							<dt className="font-mono text-label text-text-strong">{name}</dt>
							<dd className="text-ui text-text-secondary md:col-span-3">
								{text}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</SystemSection>
	);
}
