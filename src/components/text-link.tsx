import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = { href: string; children: ReactNode; arrow?: boolean };

/** A link in or near text. On hover the underline thickens from the left. */
export function TextLink({ href, children, arrow = false }: TextLinkProps) {
	const className =
		"underline-grow text-accent-text hover:text-accent-text-hover";
	const content = (
		<>
			{children}
			{arrow && <span aria-hidden="true">&nbsp;→</span>}
		</>
	);
	// Next.js Link only moves between pages. Same-page, email and outside
	// links stay plain, so the browser handles them: #section scrolls on every click.
	if (!href.startsWith("/")) {
		return (
			<a href={href} className={className}>
				{content}
			</a>
		);
	}
	return (
		<Link href={href} className={className}>
			{content}
		</Link>
	);
}
