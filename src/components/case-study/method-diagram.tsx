import { Container } from "@/components/container";

type Box = { name: string; detail: string };

/** Each step is one box, or two that happen side by side. */
const STEPS: { boxes: Box[]; isPerson?: boolean }[] = [
	{ boxes: [{ name: "Steering files", detail: "+ North Star conventions" }] },
	{ boxes: [{ name: "AI agents", detail: "draft · refactor · document" }] },
	{
		boxes: [{ name: "Team review", detail: "every change" }],
		isPerson: true,
	},
	{
		boxes: [
			{ name: "Documentation site", detail: "where the system is learned" },
		],
	},
	{ boxes: [{ name: "Release", detail: "with the whole system" }] },
];

/** One picture to screen readers: the label says what the steps show. */
export function MethodDiagram() {
	return (
		<section id="method">
			<Container>
				{/* The line sits inside the padding, so it lines up with the text. */}
				<div className="flex flex-col gap-8 border-t border-border py-12">
					<h2 className="text-h2-compact text-text-strong">The method</h2>
					<div
						role="img"
						aria-label="The method: steering files and North Star conventions guide AI agents, which draft, refactor and document. The team reviews every change before it reaches the documentation site, and then the release. Review also updates the conventions."
					>
						<div className="grid gap-y-10 lg:grid-cols-5 lg:gap-x-10">
							{STEPS.map(({ boxes, isPerson }, index) => (
								<div
									key={boxes[0]!.name}
									className="relative flex flex-col gap-3 text-center"
								>
									{index > 0 && (
										<span className="absolute inset-x-0 bottom-full flex h-10 items-center justify-center text-text-muted lg:inset-x-auto lg:inset-y-0 lg:right-full lg:h-auto lg:w-10">
											<span className="lg:hidden">↓</span>
											<span className="hidden lg:inline">→</span>
										</span>
									)}
									{boxes.map(({ name, detail }) => (
										<p
											key={name}
											className={`flex grow flex-col justify-center gap-1 rounded-lg border bg-surface px-3 py-6 ${isPerson ? "border-accent-text" : "border-border-medium"}`}
										>
											<span className="text-ui font-semibold text-text-strong">
												{name}
											</span>
											<span className="text-label text-text-secondary">
												{detail}
											</span>
										</p>
									))}
								</div>
							))}
						</div>
						<p className="pt-6 font-mono text-caption text-text-muted lg:hidden">
							↺ review updates the conventions
						</p>
						{/* The way back, from under the review step to the first one. */}
						<div className="hidden grid-cols-5 gap-x-10 lg:grid">
							<div className="relative col-span-3 mx-20 h-16 rounded-b-lg border border-t-0 border-border-strong">
								<span className="absolute top-0 left-0 -translate-x-1/2 bg-bg text-border-strong">
									↑
								</span>
								<span className="absolute inset-x-0 bottom-2 text-center font-mono text-caption text-text-muted">
									updates the conventions
								</span>
							</div>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
