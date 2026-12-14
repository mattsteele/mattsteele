import { Container } from "@/components/container";
import { ExternalArrow } from "@/components/external-arrow";
import { TextLink } from "@/components/text-link";
import { GITHUB_URL } from "@/lib/site";
import { STEERING_FILES } from "@/lib/steering";
import { VERSION } from "@/lib/version";

export function AgentsIntro() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-10 md:gap-6 md:pt-28 md:pb-16">
				<p className="font-mono text-caption text-accent-text md:text-label">
					<TextLink href="/system/">~/system</TextLink>/agents
				</p>
				<h1 className="max-w-heading text-h1 text-text-strong">
					How this site is steered
				</h1>
				<p className="max-w-lead text-lead text-text-secondary">
					This site is built and maintained with AI agents. These are the files
					that steer them, published as they are, so you can see the method I
					use every day.
				</p>
				<ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-label text-text-muted">
					<li className="text-text-strong">{STEERING_FILES.length} files</li>
					<li>AGENTS.md + .steering/</li>
					<li>{VERSION}</li>
					<li>
						<TextLink href={GITHUB_URL}>
							View on GitHub
							<ExternalArrow />
						</TextLink>
					</li>
				</ul>
			</Container>
		</section>
	);
}
