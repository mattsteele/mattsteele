import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { SystemStack } from "@/components/home/system-stack";

export function Hero() {
	return (
		<section>
			<Container className="grid animate-fade-up items-center gap-10 pt-12 pb-14 md:pt-28 md:pb-16 lg:grid-cols-3 lg:gap-16">
				<div className="flex flex-col gap-5 md:gap-8 lg:col-span-2">
					<p className="font-mono text-caption text-accent-text md:text-label">
						~/ software engineer · design systems
					</p>
					<h1 className="font-mono text-display text-text-strong uppercase word-spacing-display">
						Matt Steele
					</h1>
					<div className="flex max-w-lead flex-col gap-3 text-intro text-pretty md:gap-4">
						<p>
							I&apos;m a software engineer on an enterprise design systems team.
						</p>
						<p>
							I build the tools and workflows that help designers and developers
							ship consistent, accessible products, using AI with guardrails
							that keep the quality high.
						</p>
					</div>
					<p className="max-w-lead font-mono text-caption text-text-muted md:text-label">
						Design engineer · 10+ years in software engineering · trained in
						design · Denver area
					</p>
					<div className="flex flex-col gap-3 pt-1 sm:flex-row md:pt-2">
						<ButtonLink variant="primary" href="/work/">
							See how I work
						</ButtonLink>
						<ButtonLink variant="secondary" href="/about/">
							About me
						</ButtonLink>
					</div>
				</div>
				<SystemStack />
			</Container>
		</section>
	);
}
