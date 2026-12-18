import { SkillList } from "@/components/skill-list";
import { SplitSection } from "@/components/split-section";

const PARTS = [
	"Live component demos",
	"Code examples",
	"Search",
	"Token browser",
	"Versioned docs",
];

const STEPS = [
	{ name: "Merge request", detail: "from a template" },
	{ name: "Automated checks", detail: "tests, content and links" },
	{ name: "Preview", detail: "the change, live" },
	{ name: "Team review", detail: "every change" },
	{ name: "Monthly release", detail: "with the whole system" },
];

/** The documentation application: the one place its story is told in full. */
export function TheApplication() {
	return (
		<SplitSection id="application" title="The application">
			<div className="flex flex-col gap-8">
				<p>
					The documentation application is where designers and developers learn
					the system. I rebuilt it by hand, moving it from Vue to Next.js, React
					and TypeScript, then made it safe to change: its first automated
					tests, build checks that fail when content or links break, and a
					faster search and build pipeline.
				</p>
				<div className="flex flex-col gap-4">
					<h3 className="text-h3 text-text-strong">What’s in it</h3>
					<SkillList skills={PARTS} />
				</div>
				<div className="flex flex-col gap-4">
					<h3 className="text-h3 text-text-strong">
						How a designer’s change ships
					</h3>
					<ol className="grid gap-3 md:grid-cols-5">
						{STEPS.map(({ name, detail }) => (
							<li
								key={name}
								className="flex flex-col justify-center gap-1 rounded-lg border border-border-medium bg-surface px-3 py-5 text-center"
							>
								<span className="text-ui font-semibold text-text-strong">
									{name}
								</span>
								<span className="text-label text-text-secondary">{detail}</span>
							</li>
						))}
					</ol>
				</div>
			</div>
		</SplitSection>
	);
}
