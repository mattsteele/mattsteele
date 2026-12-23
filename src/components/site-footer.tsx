import Link from "next/link";
import { ExternalArrow } from "@/components/external-arrow";
import { LadderStep } from "@/components/ladder-step";
import { GITHUB_URL, LINKEDIN_URL, PAGES } from "@/lib/site";
import { VERSION } from "@/lib/version";

const STEPS = [
	...PAGES,
	{ href: GITHUB_URL, label: "GitHub" },
	{ href: LINKEDIN_URL, label: "LinkedIn" },
];

// Whole class names, so Tailwind can find them.
const STEP_COLORS = [
	"bg-ladder-1",
	"bg-ladder-2",
	"bg-ladder-3",
	"bg-ladder-4",
	"bg-ladder-5",
	"bg-ladder-6",
];

export function SiteFooter() {
	return (
		<footer className="font-mono print:hidden">
			<nav aria-label="Footer">
				<ul>
					{STEPS.map(({ href, label }, index) => (
						<li key={href}>
							<LadderStep href={href} color={STEP_COLORS[index]!}>
								{label}
								{href.startsWith("https:") && <ExternalArrow />}
							</LadderStep>
						</li>
					))}
				</ul>
			</nav>
			<p className="p-5 text-center text-caption text-text-muted">
				<Link
					href="/system/"
					className="text-accent-text underline transition-colors hover:text-accent-text-hover"
				>
					{VERSION}
				</Link>
				{" · Built with Next.js + Tailwind · hosted on Cloudflare · "}
				<a href="https://westerncode.com/" className="underline">
					Western Code
					<ExternalArrow />
				</a>
			</p>
		</footer>
	);
}
