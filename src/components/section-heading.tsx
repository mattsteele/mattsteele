import type { ReactNode } from "react";

type SectionHeadingProps = {
	label: string;
	title: string;
	children?: ReactNode;
};

/** The small mono label, the h2 and an optional intro. */
export function SectionHeading({
	label,
	title,
	children,
}: SectionHeadingProps) {
	return (
		<div className="flex flex-col gap-3">
			<p className="font-mono text-caption text-accent-text md:text-label">
				{label}
			</p>
			<h2 className="text-h2 text-text-strong">{title}</h2>
			{children && <p className="max-w-lead text-text-muted">{children}</p>}
		</div>
	);
}
