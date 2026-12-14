import { SplitSection } from "@/components/split-section";

const PARTS = [
	{
		title: "Steering files for context",
		text: "[One sentence on what the files hold.]",
	},
	{
		title: "North Star rules that win every tie",
		text: "[One sentence on how a rule settles a tie.]",
	},
	{
		title: "Automated checks",
		text: "[One sentence on what is checked.]",
	},
	{
		title: "Review before anything ships",
		text: "[One sentence on who reviews, and for what.]",
	},
];

export function Approach() {
	return (
		<SplitSection id="approach" title="The approach">
			<ul className="grid gap-grid md:grid-cols-2">
				{PARTS.map(({ title, text }) => (
					<li
						key={title}
						className="flex flex-col gap-card-gap rounded-lg border border-border bg-surface p-card"
					>
						<h3 className="text-lead font-semibold text-text-strong">
							{title}
						</h3>
						<p className="text-ui text-text-secondary">{text}</p>
					</li>
				))}
			</ul>
		</SplitSection>
	);
}
