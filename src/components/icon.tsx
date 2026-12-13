import type { ComponentProps } from "react";

/** A 24-unit line icon. Decorative: the control around it has the name. */
export function Icon(props: ComponentProps<"svg">) {
	return (
		<svg
			className="size-icon"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.6}
			aria-hidden="true"
			{...props}
		/>
	);
}
