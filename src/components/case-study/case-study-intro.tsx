import { Container } from "@/components/container";
import { TextLink } from "@/components/text-link";

export function CaseStudyIntro() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-10 md:gap-6 md:pt-28 md:pb-16">
				<p className="font-mono text-caption text-accent-text md:text-label">
					<TextLink href="/work/">~/work</TextLink>/steering-ai
				</p>
				<h1 className="max-w-heading text-h1 text-text-strong">
					How I steer AI across a design system
				</h1>
				<p className="max-w-lead text-lead text-text-secondary">
					Much of what I do runs through AI agents. Left alone, agents drift
					from the system. Steering files and North Star conventions keep their
					output on-system, and the team reviews every change.
				</p>
			</Container>
		</section>
	);
}
