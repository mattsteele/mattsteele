import { Container } from "@/components/container";
import { SkillList } from "@/components/skill-list";

const SKILLS = [
	"Design systems at enterprise scale",
	"Large Next.js + React applications",
	"Migrations + modernization",
	"End-to-end tests + build checks",
	"Rapid prototyping",
	"React · Angular · Vue · TypeScript",
	"Git workflows for designers",
	"Accessibility testing",
	"Developer experience + tooling",
	"AI agents, kept on-system with rules and checks",
	"Deploy pipelines on AWS",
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
				<div className="lg:col-span-3">
					<SkillList skills={SKILLS} />
				</div>
			</Container>
		</section>
	);
}
