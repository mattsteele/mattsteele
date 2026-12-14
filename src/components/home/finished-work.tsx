import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { TextLink } from "@/components/text-link";

const WORK = [
	{
		href: "/work/steering-ai/",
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
				<div className="flex flex-wrap items-end justify-between gap-4">
					<SectionHeading label="work" title="How the work gets done" />
					<TextLink href="/work/" arrow>
						All work
					</TextLink>
				</div>
				<ul className="border-t border-border">
					{WORK.map(({ href, title, tag }) => (
						<li key={href}>
							<Link
								href={href}
								className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border py-4 text-body text-text-strong transition-colors hover:border-accent-text md:py-6 md:text-lead"
							>
								{title}
								<span className="rounded-pill border border-border-strong px-2 py-1 font-mono text-caption text-text-secondary">
									{tag}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
