import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const AREAS = [
	{
		path: "components/",
		title: "Components, with the team",
		text: "Helping build the vanilla, React and Angular components alongside the rest of a small team.",
	},
	{
		path: "docs/",
		title: "Documentation",
		text: "The system’s documentation: how every component, token and standard is meant to be used. It’s where much of my time goes.",
	},
	{
		path: "icons/",
		title: "Icon library",
		text: "The icons product teams across the company draw from, released with the system every month. Another big part of my work.",
	},
	{
		path: ".steering/",
		title: "AI and tooling, steered by conventions",
		text: "AI agents, automation and tooling that make the system easier to work with, for me and for the teams who build with it, all directed by steering files and North Star conventions.",
	},
];

export function WorkAreas() {
	return (
		<section className="border-t border-border md:border-t-0">
			<Container className="flex flex-col gap-content pt-14 md:pt-16">
				<SectionHeading
					label="what I work on"
					title="A small team with company-wide reach"
				>
					Our design systems team is small and highly collaborative across
					design and development, and what we ship reaches product teams across
					the enterprise. Here is where I fit.
				</SectionHeading>
				<ul className="grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
					{AREAS.map(({ path, title, text }) => (
						<li
							key={path}
							className="flex flex-col gap-card-gap rounded-lg border border-border bg-surface p-card"
						>
							<p className="font-mono text-caption text-text-muted">{path}</p>
							<h3 className="text-h3 text-text-strong">{title}</h3>
							<p className="text-ui text-text-secondary">{text}</p>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
