import { VERSION } from "@/lib/version";

// Whole class names, so Tailwind can find them.
const LAYERS = [
	{ name: "Tokens", indent: "ml-0" },
	{ name: "Components", indent: "ml-4" },
	{ name: "Patterns + standards", indent: "ml-8" },
	{ name: "Documentation", indent: "ml-12" },
	{ name: "AI workflows", indent: "ml-16" },
];

const LAYER_CLASS = "flex justify-between rounded-md border px-4 py-2 md:py-3";

/** One picture to screen readers: the label says what the steps show. */
export function SystemStack() {
	return (
		<div
			role="img"
			aria-label="A design system stacks up from tokens to components, patterns, documentation and AI workflows, and reaches product teams"
			className="flex flex-col gap-1 font-mono text-caption md:gap-2"
		>
			<div className="flex justify-between pb-1 text-text-muted">
				<span>system.stack</span>
				<span>{VERSION}</span>
			</div>
			{LAYERS.map(({ name, indent }, index) => (
				<div
					key={name}
					className={`${LAYER_CLASS} ${indent} border-border-medium tracking-caps text-text uppercase`}
				>
					<span>{name}</span>
					<span className="text-text-muted">0{index + 1}</span>
				</div>
			))}
			<div
				className={`${LAYER_CLASS} ml-20 border-accent-text tracking-caps text-accent-text uppercase`}
			>
				<span>Product teams</span>
				<span>→</span>
			</div>
		</div>
	);
}
