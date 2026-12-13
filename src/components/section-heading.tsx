import type { ReactNode } from "react";

type SectionHeadingProps = {
	label: string;
	title: string;
	/** The smaller h2, for secondary sections. */
	compact?: boolean;
	children?: ReactNode;
};

/** The small mono label, the h2 and an optional intro. */
export function SectionHeading({
	label,
	title,
	compact = false,
	children,
}: SectionHeadingProps) {
	return (
		<div className="flex flex-col gap-3">
			<p className="font-mono text-caption text-accent-text md:text-label">
				{label}
			</p>
			<h2
				className={`text-text-strong ${compact ? "text-h2-compact" : "text-h2"}`}
			>
				{title}
			</h2>
			{children && <p className="max-w-lead text-text-muted">{children}</p>}
		</div>
	);
}
