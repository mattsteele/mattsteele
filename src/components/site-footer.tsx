import Link from "next/link";
import { ExternalArrow } from "@/components/external-arrow";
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
		<footer className="font-mono">
			<nav aria-label="Footer">
				<ul className="text-center text-caption tracking-caps text-on-ladder uppercase md:text-label">
					{STEPS.map(({ href, label }, index) => (
						<li key={href}>
							{/* The steps touch, so the focus ring sits inside. */}
							<Link
								href={href}
								className={`relative block p-4 -outline-offset-8 focus-ring-inverse after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-ladder-bar after:transition-transform after:duration-md hover:after:scale-x-100 focus-visible:after:scale-x-100 ${STEP_COLORS[index]}`}
							>
								{label}
								{href.startsWith("https:") && <ExternalArrow />}
							</Link>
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
