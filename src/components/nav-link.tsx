"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = { href: string; label: string; className?: string };

/** A header link. Knows the current page, and closes the phone menu. */
export function NavLink({ href, label, className = "" }: NavLinkProps) {
	const current = getCurrent(usePathname(), href);

	return (
		<Link
			href={href}
			aria-current={current}
			// The header stays mounted between pages, so the menu would stay open.
			onClick={(event) =>
				event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
			}
			className={`group/link text-small text-text aria-[current]:text-text-strong ${className}`}
		>
			<span className="relative pb-1 after:absolute after:inset-x-0 after:top-full after:origin-left after:scale-x-0 after:border-b-2 after:border-accent-text after:transition-transform after:duration-md group-hover/link:after:scale-x-100 group-focus-visible/link:after:scale-x-100 group-aria-[current]/link:after:scale-x-100">
				{label}
			</span>
		</Link>
	);
}

/** "page" for the page itself, true for a page inside its section. */
function getCurrent(pathname: string, href: string) {
	const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
	if (path === href) return "page";
	return path.startsWith(href) ? true : undefined;
}
