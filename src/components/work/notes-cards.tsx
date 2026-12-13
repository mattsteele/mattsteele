import { Container } from "@/components/container";
import { LinkCard } from "@/components/link-card";
import { TextLink } from "@/components/text-link";
import { NOTES } from "@/lib/notes";

export function NotesCards() {
	return (
		<section>
			<Container className="flex flex-col gap-8 pb-14 md:pb-24">
				<div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
					<h2 className="text-h2-compact text-text-strong">
						Notes on how I work
					</h2>
					<TextLink href="/notes/" arrow>
						All notes
					</TextLink>
				</div>
				<ul className="grid gap-grid lg:grid-cols-3">
					{[NOTES.prototyping, NOTES.docs, NOTES.dx].map(
						({ href, topic, title, summary }) => (
							<LinkCard key={topic} href={href} label={topic} title={title}>
								{summary}
							</LinkCard>
						),
					)}
				</ul>
			</Container>
		</section>
	);
}
