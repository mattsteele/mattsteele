import { ButtonLink } from "@/components/button-link";
import { LadderStep } from "@/components/ladder-step";
import { NavLink } from "@/components/nav-link";
import { SpecList } from "@/components/system/spec-list";
import { SystemSection } from "@/components/system/system-section";
import { TextLink } from "@/components/text-link";
import { getToken } from "@/lib/tokens";

const ID = "motion";
const HERE = `#${ID}`;

const duration = (name: string) => `${name} · ${getToken(`--${name}`)}`;

const RULES = [
	{
		name: "Footer steps and header nav: a bar grows left to right",
		value: duration("duration-md"),
	},
	{
		name: "Buttons: the fill wipes in from the left",
		value: duration("duration-sm"),
	},
	{
		name: "Text links: a 2 px underline grows in",
		value: duration("duration-sm"),
	},
	{
		name: "Header logo: the icon turns to the accent",
		value: duration("duration-sm"),
	},
	{
		name: "Cards: the edge turns to the accent",
		value: duration("duration-sm"),
	},
	{
		name: "Page load: the first section fades up 20 px",
		value: duration("duration-lg"),
	},
	{ name: "Easing, everywhere", value: getToken("--ease-standard") },
	{
		name: "prefers-reduced-motion: reduce",
		value: "every state appears instantly",
	},
];

export function Motion() {
	return (
		<SystemSection id={ID} className="grid gap-8 lg:grid-cols-4 lg:gap-12">
			<div className="flex flex-col gap-6 lg:col-span-3">
				<div className="flex flex-col gap-2">
					<h2 className="text-h2-compact text-text-strong">Motion</h2>
					<p className="font-mono text-caption text-text-muted">
						three durations · one easing · off when reduced motion is on
					</p>
				</div>
				<SpecList rows={RULES} />
			</div>
			{/* The real components. Their links lead back to this section. */}
			<div className="flex flex-col items-start gap-5 self-start rounded-lg border border-border bg-surface p-6">
				<h3 className="font-mono text-caption text-accent-text">
					hover or tab to try
				</h3>
				<div className="w-full">
					<LadderStep href={HERE} color="bg-ladder-3">
						Footer step
					</LadderStep>
				</div>
				<NavLink href={HERE} label="Nav link" />
				<ButtonLink variant="primary" href={HERE}>
					Button
				</ButtonLink>
				<ButtonLink variant="secondary" href={HERE}>
					Secondary
				</ButtonLink>
				<p className="text-ui">
					A sentence with a <TextLink href={HERE}>text link</TextLink> in it.
				</p>
			</div>
		</SystemSection>
	);
}
