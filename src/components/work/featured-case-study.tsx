import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { ReviewLoop } from "@/components/work/review-loop";

const FACTS = [
	{
		term: "Problem",
		text: "Agents write plausible code that ignores tokens, conventions and the docs that go with them.",
	},
	{
		term: "Approach",
		text: "Steering files for context, North Star rules that win every tie, automated checks, and review in both themes before anything ships.",
	},
	{
		term: "Outcome",
		text: "This site is the proof: built with AI agents under these rules, it passes accessibility checks in both themes and scores 100 in Lighthouse on every page, and every change is reviewed before release.",
	},
];

export function FeaturedCaseStudy() {
	return (
		<section aria-label="Featured case study">
			<Container className="pb-14 md:pb-24">
				<div className="grid gap-8 rounded-lg border border-border bg-surface p-6 md:p-12 lg:grid-cols-3">
					<div className="flex flex-col items-start gap-5 lg:col-span-2">
						<p className="font-mono text-caption text-accent-text md:text-label">
							featured case study
						</p>
						<h2 className="text-h2 text-text-strong">
							How I steer AI across a design system
						</h2>
						<p className="text-lead text-text-secondary">
							Much of what I do runs through AI agents. Left alone, agents drift
							from the system. Steering files and North Star conventions keep
							their output on-system, and the team reviews every change.
						</p>
						<dl>
							{FACTS.map(({ term, text }) => (
								<div
									key={term}
									className="flex flex-col gap-1 border-t border-border py-4 md:flex-row md:items-baseline md:gap-6"
								>
									<dt className="shrink-0 font-mono text-label text-accent-text md:w-28">
										{term}
									</dt>
									<dd>{text}</dd>
								</div>
							))}
						</dl>
						<ButtonLink variant="primary" href="/work/steering-ai/">
							Read the case study
						</ButtonLink>
					</div>
					<ReviewLoop />
				</div>
			</Container>
		</section>
	);
}
