import type { ReactNode } from "react";

type ContainerProps = { children: ReactNode; className?: string };

/** Centers content at the page width. The side padding sits outside it. */
export function Container({ children, className = "" }: ContainerProps) {
	return (
		<div className={`mx-auto box-content max-w-page px-gutter ${className}`}>
			{children}
		</div>
	);
}
