import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const CARDS = [
	{
		label: "onboarding",
		title: "Helping teams adopt the system",
		text: "The documentation and onboarding materials that help product teams start with the system and use it well.",
	},
	{
		label: "across disciplines",
		title: "Product, design and engineering",
		text: "Working across all three so what I build fits real product goals and accessibility standards.",
	},
	{
		label: "developer experience",
		title: "Listening to the people who build with it",
		text: "Designers and engineers are the system’s users. I pay attention to where they get stuck and smooth the path.",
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
