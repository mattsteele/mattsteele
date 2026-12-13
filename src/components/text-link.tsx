import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = { href: string; children: ReactNode; arrow?: boolean };

/** A link in or near text. On hover the underline thickens from the left. */
export function TextLink({ href, children, arrow = false }: TextLinkProps) {
	return (
		<Link
			href={href}
			className="underline-grow text-accent-text hover:text-accent-text-hover"
		>
			{children}
			{arrow && <span aria-hidden="true">&nbsp;→</span>}
		</Link>
	);
}
