import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const AREAS = [
	{
		path: "components/",
		title: "Components, with the team",
		text: "Accessible Web Components, plus React and Angular versions, built to be easy to use.",
	},
	{
		path: "docs/",
		title: "Documentation",
		text: "How every component, token and standard is meant to be used. Good docs are developer experience, and much of my time goes here.",
	},
	{
		path: "icons/",
		title: "Icon library",
		text: "The icons product teams across the company use, shipped in each monthly release.",
	},
	{
		path: ".steering/",
		title: "AI, kept on-system",
		text: "AI agents speed up the work. Steering files and automated checks keep what they make accessible and consistent with the system.",
	},
];

export function WorkAreas() {
	return (
		<section className="border-t border-border md:border-t-0">
			<Container className="flex flex-col gap-content pt-14 md:pt-16">
				<SectionHeading
					label="what I work on"
					title="The blocks other teams build with"
				>
					A small, collaborative design systems team. We ship a release every
					month, and it reaches product teams across the company. Here&apos;s
					where I spend my time.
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
