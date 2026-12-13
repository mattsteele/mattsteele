import { LinkCard } from "@/components/link-card";
import { SystemSection } from "@/components/system/system-section";

const CARDS = [
	{
		href: "/system/icons/",
		label: "/system/icons",
		title: "Icons",
		text: "24 icons on one grid, with construction rules and usage.",
	},
	{
		href: "/system/agents/",
		label: "/system/agents",
		title: "Steering files",
		text: "The AGENTS.md and conventions that steer the AI agents building this site.",
	},
];

export function MoreInTheSystem() {
	return (
		<SystemSection className="flex flex-col">
			{/* The cards' h3 titles need an h2. The boards don't show one. */}
			<h2 className="sr-only">More in the system</h2>
			<ul className="grid gap-grid md:grid-cols-2">
				{CARDS.map(({ href, label, title, text }) => (
					<LinkCard
						key={href}
						href={href}
						label={label}
						title={
							<>
								{title}
								<span aria-hidden="true">&nbsp;→</span>
							</>
						}
					>
						{text}
					</LinkCard>
				))}
			</ul>
		</SystemSection>
	);
}
