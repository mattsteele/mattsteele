import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const WORK = [
	{
		href: "/work/",
		title: "How I steer AI across a design system",
		tag: "case study",
	},
	{
		href: "/system/",
		title: "The design system behind this site",
		tag: "design system",
	},
	{
		href: "/system/agents/",
		title: "How this site is steered",
		tag: "steering files",
	},
];

export function FinishedWork() {
	return (
		<section id="finished-work">
			<Container className="flex flex-col gap-8 py-section">
				<SectionHeading label="work" title="How the work gets done" />
				<ul className="border-t border-border">
					{WORK.map(({ href, title, tag }) => (
						<li key={href}>
							<Link
								href={href}
								className="group/row flex flex-col items-start gap-2 border-b border-border py-4 text-body text-text-strong transition-colors hover:border-accent-text md:flex-row md:items-baseline md:justify-between md:gap-6 md:py-6 md:text-lead"
							>
								{title}
								<span className="flex items-center gap-4">
									<span className="rounded-pill border border-border-strong px-2 py-1 font-mono text-caption text-text-secondary">
										{tag}
									</span>
									{/* Shows the row is a link before it's hovered. */}
									<span
										aria-hidden="true"
										className="text-text-muted transition group-hover/row:translate-x-1 group-hover/row:text-accent-text group-focus-visible/row:translate-x-1 group-focus-visible/row:text-accent-text"
									>
										→
									</span>
								</span>
							</Link>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
