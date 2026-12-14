import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";
import { TextLink } from "@/components/text-link";

const STEPS = [
	{ name: "North Star + steering files" },
	{ name: "Agent drafts the change" },
	{ name: "Checks run: tokens, contrast, build" },
	{ name: "I review in both themes", isPerson: true },
	{ name: "Release + changelog" },
];

export function Loop() {
	return (
		<SystemSection
			id="loop"
			className="flex flex-col items-start gap-6 md:pb-28"
		>
			<div className="w-full">
				<SystemHeading title="The loop" note="every change, every time" />
			</div>
			<ol className="flex flex-wrap gap-3 font-mono text-label">
				{STEPS.map(({ name, isPerson }, index) => (
					<li key={name} className="flex items-center gap-3">
						<span
							className={`rounded-md border p-4 ${isPerson ? "border-accent-text text-accent-text" : "border-border-medium"}`}
						>
							{name}
						</span>
						{index < STEPS.length - 1 && (
							<span aria-hidden="true" className="text-text-muted">
								→
							</span>
						)}
					</li>
				))}
			</ol>
			<TextLink href="/work/steering-ai/" arrow>
				How I use the same method at work
			</TextLink>
		</SystemSection>
	);
}
