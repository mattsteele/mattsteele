import { Fragment } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { SystemStack } from "@/components/home/system-stack";

const DETAILS = [
	"Design engineer",
	"10+ years in software engineering",
	"trained in design",
	"Denver area",
];

export function Hero() {
	return (
		<section>
			<Container className="grid animate-fade-up items-center gap-10 pt-12 pb-2 md:pt-28 md:pb-16 lg:grid-cols-3 lg:gap-16">
				<div className="flex flex-col gap-5 md:gap-8 lg:col-span-2">
					<p className="font-mono text-caption text-accent-text md:text-label">
						~/ software engineer · design systems
					</p>
					<h1 className="font-mono text-display text-text-strong uppercase word-spacing-display">
						Matt Steele
					</h1>
					<p className="max-w-lead text-intro text-pretty">
						I&apos;m a software engineer on an enterprise design systems team. I
						build the tools and workflows that help designers and developers
						ship consistent, accessible products, using AI with guardrails that
						keep the quality high.
					</p>
					{/* Each detail stays on one line, so none breaks in the middle. */}
					<p className="max-w-lead font-mono text-caption text-text-muted md:text-label">
						{DETAILS.map((detail, index) => (
							<Fragment key={detail}>
								{index > 0 && " · "}
								<span className="whitespace-nowrap">{detail}</span>
							</Fragment>
						))}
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
