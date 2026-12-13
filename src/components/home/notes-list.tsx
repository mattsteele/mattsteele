import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { TextLink } from "@/components/text-link";

// Placeholders: the posts aren't written, so both lead to the Notes page.
const NOTES = [
	{
		href: "/notes/",
		title: "Documentation is part of the product",
		topic: "docs",
	},
	{
		href: "/notes/",
		title: "Design, prototype, test, repeat",
		topic: "prototyping",
	},
];

export function NotesList() {
	return (
		<section id="notes">
			<Container className="flex flex-col gap-8 py-section">
				<div className="flex flex-wrap items-end justify-between gap-4">
					<SectionHeading label="notes" title="How the work gets done" />
					<TextLink href="/notes/" arrow>
						All notes
					</TextLink>
				</div>
				<ul className="border-t border-border">
					{NOTES.map(({ href, title, topic }) => (
						<li key={title}>
							<Link
								href={href}
								className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border py-4 text-body text-text-strong transition-colors hover:border-accent-text md:py-6 md:text-lead"
							>
								{title}
								<span className="rounded-pill border border-border-strong px-2 py-1 font-mono text-caption text-text-secondary">
									{topic}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
