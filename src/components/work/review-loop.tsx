import { Fragment } from "react";

const STEPS = [
	{ name: "Steering files + North Star" },
	{ name: "AI agents draft" },
	{ name: "Checks: tokens, contrast, build" },
	{ name: "Review in both themes", isPerson: true },
	{ name: "Monthly release" },
];

/** One picture to screen readers: the label says what the steps show. */
export function ReviewLoop() {
	return (
		<div
			role="img"
			aria-label="The loop: steering files and North Star, AI agents draft, checks run, review in both themes, monthly release; review updates the conventions"
			className="flex flex-col gap-2 font-mono text-label"
		>
			{STEPS.map(({ name, isPerson }, index) => (
				<Fragment key={name}>
					{index > 0 && <span className="pl-4 text-text-muted">↓</span>}
					<span
						className={`rounded-md border px-4 py-3 ${isPerson ? "border-accent-text text-accent-text" : "border-border-medium text-text"}`}
					>
						{name}
					</span>
				</Fragment>
			))}
			<span className="pt-2 text-caption text-text-muted">
				↺ review updates the conventions
			</span>
		</div>
	);
}
