import { Container } from "@/components/container";

const SKILLS = [
	"Design systems at enterprise scale",
	"Design-to-code judgment",
	"Design → prototype → test",
	"Angular · React · Vue",
	"Documentation + icon systems",
	"Accessibility · WCAG 2.2 AA",
	"Developer experience + tooling",
	"AI agents, steered by conventions",
	"AWS, hands-on",
];

export function Skills() {
	return (
		<section id="skills">
			<Container className="grid gap-8 py-14 md:py-24 lg:grid-cols-4 lg:gap-12">
				<div className="flex flex-col gap-3">
					<h2 className="text-h2-compact text-text-strong">What I bring</h2>
					<p className="text-text-muted">
						The short version, for hiring managers and the engineers
						they&apos;ll ask.
					</p>
				</div>
				<ul className="grid gap-3 font-mono text-label sm:grid-cols-2 md:grid-cols-3 lg:col-span-3">
					{SKILLS.map((skill) => (
						<li
							key={skill}
							className="rounded-md border border-border px-5 py-4"
						>
							{skill}
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
