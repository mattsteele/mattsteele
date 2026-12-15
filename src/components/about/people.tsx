import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const CARDS = [
	{
		label: "contributing",
		title: "Helping designers contribute",
		text: "Teaching designers to add content, manage branches and open merge requests.",
	},
	{
		label: "code review",
		title: "Reviewing as a team",
		text: "Code is reviewed by the whole team, mine and AI-assisted work included.",
	},
	{
		label: "accessibility",
		title: "Accessibility, with specialists",
		text: "Automated checks, screen reader testing and audits, with the accessibility specialists on the team.",
	},
];

export function People() {
	return (
		<section id="people" className="border-y border-border bg-surface">
			<Container className="flex flex-col gap-content py-14 md:py-24">
				<SectionHeading label="people" title="How I work with people" compact>
					A design system only works if people want to use it. A lot of my work
					is making that easy.
				</SectionHeading>
				<ul className="grid gap-grid lg:grid-cols-3">
					{CARDS.map(({ label, title, text }) => (
						<li
							key={label}
							className="flex flex-col gap-3 rounded-lg border border-border p-card"
						>
							<p className="font-mono text-caption text-accent-text">{label}</p>
							<h3 className="text-h3 text-text-strong">{title}</h3>
							<p className="text-ui text-text-secondary">{text}</p>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
