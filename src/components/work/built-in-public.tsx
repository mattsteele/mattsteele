import { Container } from "@/components/container";
import { ExternalArrow } from "@/components/external-arrow";
import { LinkCard } from "@/components/link-card";
import { GITHUB_URL } from "@/lib/site";

const CARDS = [
	{
		href: "/system/",
		label: "/system",
		title: "The system",
		text: "Tokens, type, spacing, components and the site’s history.",
	},
	{
		href: "/system/icons/",
		label: "/system/icons",
		title: "Icons",
		text: "24 icons on one grid, with construction rules.",
	},
	{
		href: "/system/agents/",
		label: "/system/agents",
		title: "Steering files",
		text: "The AGENTS.md and conventions behind this site.",
	},
	{
		href: GITHUB_URL,
		label: "github",
		title: "Source on GitHub",
		text: "The code and the steering files, in the open.",
	},
];

export function BuiltInPublic() {
	return (
		<section id="built-in-public" className="border-y border-border bg-surface">
			<Container className="grid gap-8 py-14 md:py-20 lg:grid-cols-4 lg:gap-12">
				<div className="flex flex-col gap-3">
					<h2 className="text-h2-compact text-text-strong">Built in public</h2>
					<p className="text-text-muted">
						This site runs on its own small design system, built the way I build
						at work. The code is public, so you can check it.
					</p>
				</div>
				<ul className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
					{CARDS.map(({ href, label, title, text }) => (
						<LinkCard
							key={href}
							variant="compact"
							href={href}
							label={label}
							title={
								<>
									{title}
									{href === GITHUB_URL ? (
										<ExternalArrow />
									) : (
										<span aria-hidden="true">&nbsp;→</span>
									)}
								</>
							}
						>
							{text}
						</LinkCard>
					))}
				</ul>
			</Container>
		</section>
	);
}
