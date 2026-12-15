import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const AREAS = [
	{
		path: "docs-site/",
		title: "The documentation site",
		text: "I built it, and I maintain it, modernize it and release it every month. It’s where designers and developers learn how every component and token is meant to be used.",
	},
	{
		path: "contributing/",
		title: "Helping designers contribute",
		text: "Designers write much of the content. I make contributing easy: the workflow, branches and merge requests.",
	},
	{
		path: ".steering/",
		title: "AI, kept on-system",
		text: "AI agents help me draft, refactor and document. Rules and checks I wrote keep the output consistent, and the team reviews every change.",
	},
];

export function WorkAreas() {
	return (
		<section className="border-t border-border md:border-t-0">
			<Container className="flex flex-col gap-content pt-14 md:pt-16">
				<SectionHeading label="what I work on" title="My part of the system">
					I&apos;m one engineer on a design systems team. The team builds the
					tokens and components. Here&apos;s my part.
				</SectionHeading>
				<ul className="grid gap-grid md:grid-cols-3">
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
