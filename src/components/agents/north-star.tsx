import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";
import { NORTH_STAR_RULES } from "@/lib/steering";

export function NorthStar() {
	return (
		<SystemSection id="north-star" className="flex flex-col gap-6">
			<SystemHeading
				title="North Star"
				note={`${NORTH_STAR_RULES.length} rules that win every tie`}
			/>
			<ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				{NORTH_STAR_RULES.map(({ title, text }, index) => (
					<li
						key={title}
						className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-6"
					>
						<p className="font-mono text-caption text-accent-text">
							0{index + 1}
						</p>
						<h3 className="text-h3 text-text-strong">{title}</h3>
						<p className="text-small text-text-secondary">
							<InlineCode text={text} />
						</p>
					</li>
				))}
			</ol>
		</SystemSection>
	);
}

/** Shows `code` in the Markdown text as code. */
function InlineCode({ text }: { text: string }) {
	return text.split("`").map((part, index) =>
		index % 2 === 1 ? (
			<code key={index} className="font-mono text-label">
				{part}
			</code>
		) : (
			part
		),
	);
}
