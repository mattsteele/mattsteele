import { SystemSection } from "@/components/system/system-section";

// Lighthouse and axe-core are checked at each release (.steering/release.md;
// the tests run axe-core on every page). Contrast is checked on every commit.
// The home page weight is measured by scripts/measure-weight.mjs on every
// build, which replaces the marker below. Use "[—]" for a number not measured.
const RESULTS = [
	{
		value: "100",
		name: "Lighthouse",
		detail: "every score, mobile, every page",
	},
	{ value: "0", name: "axe-core issues", detail: "every page, both themes" },
	{
		value: "[HOME PAGE WEIGHT]",
		name: "Home page weight",
		detail: "fonts included, before analytics",
	},
	{ value: "4.5:1+", name: "Text contrast", detail: "every pair, both themes" },
];

export function Quality() {
	return (
		<SystemSection id="quality" className="flex flex-col gap-8">
			<div className="flex max-w-lead flex-col gap-3">
				<div className="flex flex-col gap-2">
					<h2 className="text-h2-compact text-text-strong">
						Quality, measured
					</h2>
					<p className="font-mono text-caption text-text-muted">
						checked on every release
					</p>
				</div>
				<p className="text-ui text-text-secondary">
					This site aims for WCAG 2.2 AA in both themes: semantic HTML, full
					keyboard support, visible focus and reduced motion respected.
				</p>
			</div>
			<dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
				{RESULTS.map(({ value, name, detail }) => (
					<div
						key={name}
						className="flex flex-col gap-1 rounded-lg border border-border bg-surface p-card"
					>
						<dt className="text-ui text-text-strong">
							{name}
							<span className="block font-mono text-caption text-text-muted">
								{detail}
							</span>
						</dt>
						<dd className="order-first pb-3 font-mono text-h2 text-accent-text">
							{value}
						</dd>
					</div>
				))}
			</dl>
		</SystemSection>
	);
}
