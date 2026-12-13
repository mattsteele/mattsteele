import type { ComponentProps } from "react";

const VARIANTS = {
	primary:
		"bg-accent-fill font-semibold text-on-accent before:bg-hover-on-accent",
	secondary: "border border-border-strong text-text before:bg-hover-on-bg",
};

type ButtonLinkProps = Omit<ComponentProps<"a">, "className"> & {
	variant: keyof typeof VARIANTS;
};

/** A link that looks like a button. On hover a fill wipes in from the left. */
export function ButtonLink({ variant, ...props }: ButtonLinkProps) {
	return (
		<a
			className={`relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-md px-6 text-ui before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform hover:before:scale-x-100 ${VARIANTS[variant]}`}
			{...props}
		/>
	);
}
