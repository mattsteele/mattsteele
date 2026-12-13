import { Container } from "@/components/container";

export function WorkIntro() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-10 md:gap-6 md:pt-24 md:pb-16">
				<p className="font-mono text-caption text-accent-text md:text-label">
					~/work
				</p>
				<h1 className="max-w-heading text-h1 text-text-strong">
					Most of my work is internal. Here&apos;s how it gets done.
				</h1>
				<p className="max-w-lead text-lead text-text-secondary">
					It lives in private company repositories, so I can&apos;t show the
					code. Instead: one method in depth, a few shorter notes, and the parts
					I build in public.
				</p>
			</Container>
		</section>
	);
}
