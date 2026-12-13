import { SpecList } from "@/components/system/spec-list";
import { SystemSection } from "@/components/system/system-section";
import { TextLink } from "@/components/text-link";
import { EMAIL } from "@/lib/site";
import { VERSION } from "@/lib/version";

// [—] is filled in at release. Contrast is checked on every commit.
const RESULTS = [
	{
		name: "Lighthouse, mobile, every page",
		value: "performance [—] · accessibility [—] · best practices [—] · SEO [—]",
	},
	{ name: "axe-core, every page, both themes", value: "[—] issues" },
	{ name: "Home page weight, fonts included", value: "[—] KB" },
	{ name: "Text contrast, both themes", value: "every pair ≥ 4.5:1" },
];

export function Quality() {
	return (
		<SystemSection id="quality" className="grid gap-8 lg:grid-cols-3 lg:gap-12">
			<div className="flex flex-col gap-6 lg:col-span-2">
				<div className="flex flex-col gap-2">
					<h2 className="text-h2-compact text-text-strong">
						Quality, measured
					</h2>
					<p className="font-mono text-caption text-text-muted">
						measured on {VERSION} · [DATE] · rerun on every release
					</p>
				</div>
				<SpecList rows={RESULTS} />
			</div>
			<div className="flex flex-col items-start gap-3 rounded-lg border border-border bg-surface p-card">
				<h3 className="font-mono text-caption text-accent-text">
					accessibility statement
				</h3>
				<p className="text-ui text-text-secondary">
					This site aims for WCAG 2.2 AA in both themes: semantic HTML, full
					keyboard support, visible focus and reduced motion respected. If
					something doesn&apos;t work for you, please tell me.
				</p>
				<TextLink href={`mailto:${EMAIL}`} arrow>
					Email me
				</TextLink>
			</div>
		</SystemSection>
	);
}
