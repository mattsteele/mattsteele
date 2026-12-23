import type { ReactNode } from "react";

type SystemHeadingProps = { title: string; note?: ReactNode };

/** A section title on /system, with an optional small note on the right. */
export function SystemHeading({ title, note }: SystemHeadingProps) {
	return (
		<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
			<h2 className="text-h2-compact text-text-strong">{title}</h2>
			{note && <p className="font-mono text-caption text-text-muted">{note}</p>}
		</div>
	);
}
