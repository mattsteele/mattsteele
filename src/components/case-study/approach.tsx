import { SplitSection } from "@/components/split-section";

const PARTS = [
	"Steering files for context",
	"North Star rules that win every tie",
	"Automated checks",
	"Review before anything ships",
];

export function Approach() {
	return (
		<SplitSection id="approach" title="The approach">
			<ul className="grid gap-grid md:grid-cols-2">
				{PARTS.map((title) => (
					<li
						key={title}
						className="rounded-lg border border-border bg-surface p-card"
					>
						<h3 className="text-lead font-semibold text-text-strong">
							{title}
						</h3>
					</li>
				))}
			</ul>
		</SplitSection>
	);
}
