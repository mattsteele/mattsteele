import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { TextLink } from "@/components/text-link";
import { CONTACT } from "@/lib/resume";

export function ResumeIntro() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-10 md:gap-6 md:pt-28 md:pb-16 print:gap-2 print:pt-0 print:pb-5">
				<p className="font-mono text-caption text-accent-text md:text-label print:hidden">
					~/resume
				</p>
				<h1 className="text-h1 text-text-strong">Matt Steele</h1>
				<p className="text-lead text-text-secondary">
					Senior Software Engineer · Denver, CO
				</p>
				<ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-label">
					{CONTACT.map(({ href, label }) => (
						<li key={href}>
							<TextLink href={href}>{label}</TextLink>
						</li>
					))}
				</ul>
				<div className="pt-2 print:hidden">
					<ButtonLink
						variant="primary"
						href="/resume/matt-steele-resume.pdf"
						prefetch={false}
						download
					>
						Download PDF
					</ButtonLink>
				</div>
			</Container>
		</section>
	);
}
