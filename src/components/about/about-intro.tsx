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
							I&apos;m a senior software engineer on the design systems team at
							a large enterprise, building for product teams across the company.
							Most of my career has been engineering, and I came to it from a
							traditional design background. That mix is why I describe myself
							as a design engineer: I care how the system looks and reads as
							much as how it&apos;s built.
						</p>
						<p>
							Our team is small and highly collaborative across design and
							development, and what we ship reaches product teams across the
							company. We build what other designers and engineers build with,
							so developer experience matters to me as much as the components
							themselves, including the tooling and automation that make the
							system easier to adopt. I help build and grow the system with the
							team.
						</p>
						<p>
							My work goes past the front end, too. I&apos;m comfortable in AWS
							and handle most of my own infrastructure.
						</p>
						<p>
							10+ years in software engineering, with my current company since
							2017.
						</p>
					</div>
				</div>
				<div className="flex flex-col gap-5">
					<ImagePlaceholder
						label="Self-portrait, drawn by me"
						className="aspect-square"
					/>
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
