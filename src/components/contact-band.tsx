import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { ExternalArrow } from "@/components/external-arrow";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";

export function ContactBand() {
	return (
		<section
			aria-label="Contact"
			className="border-t border-border bg-surface print:hidden"
		>
			<Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
				<div className="flex flex-col gap-3">
					<h2 className="text-h2-compact text-text-strong">Let&apos;s talk</h2>
					<p className="text-text-secondary">
						Hiring a senior engineer for design systems, front-end platform,
						developer experience or AI workflows? I&apos;d be glad to hear from
						you.
					</p>
				</div>
				<div className="flex flex-wrap gap-3 md:shrink-0">
					<ButtonLink variant="primary" href={`mailto:${EMAIL}`}>
						Email me
					</ButtonLink>
					<ButtonLink variant="secondary" href={LINKEDIN_URL}>
						LinkedIn
						<ExternalArrow />
					</ButtonLink>
				</div>
			</Container>
		</section>
	);
}
