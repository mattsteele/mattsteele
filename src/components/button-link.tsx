import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTS = {
	primary: "bg-accent-fill font-semibold text-on-accent wipe-hover-on-accent",
	secondary: "border border-border-strong text-text wipe-hover-on-bg",
};

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
	variant: keyof typeof VARIANTS;
};

/** A link that looks like a button. On hover a fill wipes in from the left. */
export function ButtonLink({ variant, ...props }: ButtonLinkProps) {
	return (
		<Link
			className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 text-ui ${VARIANTS[variant]}`}
			{...props}
		/>
	);
}
