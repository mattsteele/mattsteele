import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTS = {
	primary: "bg-accent-fill font-semibold text-on-accent wipe-hover-on-accent",
	secondary: "border border-border-strong text-text wipe-hover-on-bg",
};

type ButtonLinkProps = Omit<ComponentProps<"a">, "className" | "href"> & {
	href: string;
	variant: keyof typeof VARIANTS;
};

/** A link that looks like a button. On hover a fill wipes in from the left. */
export function ButtonLink({ variant, href, ...props }: ButtonLinkProps) {
	const className = `inline-flex min-h-12 items-center justify-center rounded-md px-6 text-ui ${VARIANTS[variant]}`;
	// Next.js Link only moves between pages. Same-page, email, outside and
	// download links stay plain, so the browser handles them: #section scrolls
	// on every click, and a file is never prefetched.
	if (!href.startsWith("/") || props.download) {
		return <a href={href} className={className} {...props} />;
	}
	return <Link href={href} className={className} {...props} />;
}
