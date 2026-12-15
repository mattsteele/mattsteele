import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { EMAIL } from "@/lib/site";

export function AboutIntro() {
	return (
		<section>
			<Container className="grid animate-fade-up items-start gap-10 pt-12 pb-14 md:py-24 lg:grid-cols-3 lg:gap-16">
				{/* First in the code, so phones and screen readers start with the h1. */}
				<div className="flex flex-col gap-5 md:gap-6 lg:order-last lg:col-span-2">
					<p className="font-mono text-caption text-accent-text md:text-label">
						~/about
					</p>
					<h1 className="text-h1 text-text-strong">
						Engineer by trade, designer by training.
					</h1>
					<div className="flex flex-col gap-5 text-body md:gap-6 md:text-lead">
						<p>
							I&apos;m a design engineer on the design systems team at a large
							enterprise. I came to software from a design background, and I
							care how the system looks and reads as much as how it&apos;s
							built.
						</p>
						<p>
							I build what other designers and developers build with, so
							developer experience is the job: components that are easy to use,
							docs that answer the question, and tooling that makes the right
							way the easy way. I help build and grow the system with the team.
						</p>
						<p>
							I&apos;m not a DevOps engineer, but I like to learn and serve
							myself where I can: I manage my own deploy pipelines on AWS and
							can troubleshoot most problems.
						</p>
						<p>
							10+ years in software engineering, with my current company since
							2017.
						</p>
					</div>
				</div>
				<div className="flex flex-col gap-5">
					<ImagePlaceholder label="Portrait" className="aspect-square" />
					<div className="flex flex-col gap-1">
						<p className="font-mono text-lead text-text-strong uppercase">
							Matt Steele
						</p>
						<p className="text-small text-text-secondary">
							Senior Software Engineer
						</p>
						<p className="font-mono text-caption text-text-muted">
							Design systems · Denver area
						</p>
					</div>
					<div className="flex flex-col gap-3 sm:flex-row">
						<ButtonLink variant="primary" href="/resume/">
							Résumé
						</ButtonLink>
						<ButtonLink variant="secondary" href={`mailto:${EMAIL}`}>
							Email me
						</ButtonLink>
					</div>
				</div>
			</Container>
		</section>
	);
}
