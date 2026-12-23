import type { ComponentProps } from "react";

/** A 44 px square button. Give it an accessible name. */
export function IconButton(
	props: Omit<ComponentProps<"button">, "type" | "className">,
) {
	return (
		<button
			type="button"
			className="flex size-target cursor-pointer items-center justify-center rounded-md border border-border-strong text-text transition-colors hover:border-accent-text"
			{...props}
		/>
	);
}
