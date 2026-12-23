import { Container } from "@/components/container";
import { ExternalArrow } from "@/components/external-arrow";
import { TextLink } from "@/components/text-link";
import { GITHUB_URL } from "@/lib/site";
import { VERSION } from "@/lib/version";

export function SystemIntro() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-10 md:gap-6 md:pt-28 md:pb-16">
				<p className="font-mono text-caption text-accent-text md:text-label">
					~/system
				</p>
				<h1 className="max-w-heading text-h1 text-text-strong">
					The design system behind this site
				</h1>
				<p className="max-w-lead text-lead text-text-secondary">
					Tokens, type, spacing and components, versioned and released the way I
					work on systems every day. Every page here is built from these parts
					and nothing else.
				</p>
				<ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-label text-text-muted">
					<li className="font-semibold text-text-strong">{VERSION}</li>
					<li>released December 22, 2026</li>
					<li>Next.js + Tailwind v4</li>
					<li>
						<TextLink href="#history">History</TextLink>
					</li>
					<li>
						<TextLink href="/system/agents/">Steering files</TextLink>
					</li>
					<li>
						<TextLink href={`${GITHUB_URL}/mattsteele`}>
							Source on GitHub
							<ExternalArrow />
						</TextLink>
					</li>
				</ul>
			</Container>
		</section>
	);
}
