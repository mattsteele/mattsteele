import { Container } from "@/components/container";

const PRINCIPLES = [
	{
		topic: "prototyping",
		title: "Design, prototype, test, repeat",
		text: "What three years of prototyping taught me about what belongs in a design system.",
	},
	{
		topic: "docs",
		title: "Documentation is part of the product",
		text: "Why a component change without its docs is half a change.",
	},
	{
		topic: "dx",
		title: "Developer experience for the people who build with it",
		text: "Tooling, automation and docs that make a design system easier to adopt than to work around.",
	},
];

export function Principles() {
	return (
		<section id="how-i-work">
			<Container className="flex flex-col gap-8 pb-14 md:pb-24">
				<h2 className="border-b border-border pb-5 text-h2-compact text-text-strong">
					How I work
				</h2>
				<ul className="grid gap-grid lg:grid-cols-3">
					{PRINCIPLES.map(({ topic, title, text }) => (
						<li
							key={topic}
							className="flex flex-col gap-card-gap rounded-lg border border-border bg-surface p-card"
						>
							<p className="font-mono text-caption text-text-muted">{topic}</p>
							<h3 className="text-h3 text-text-strong">{title}</h3>
							<p className="text-ui text-text-secondary">{text}</p>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
