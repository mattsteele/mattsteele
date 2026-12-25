import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";
import { TextLink } from "@/components/text-link";

const STEPS = [
	{ name: "North Star + steering files" },
	{ name: "Agent drafts the change" },
	{ name: "Checks run: tokens, contrast, build" },
	{ name: "I review in both themes", isPerson: true },
	{ name: "Release" },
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
			{/* A row on wide screens, a column below. The arrows are decoration. */}
			<ol className="grid w-full gap-y-10 font-mono text-label lg:grid-cols-5 lg:gap-x-10">
				{STEPS.map(({ name, isPerson }, index) => (
					<li key={name} className="relative flex">
						{index > 0 && (
							<span
								aria-hidden="true"
								className="absolute inset-x-0 bottom-full flex h-10 items-center justify-center text-text-muted lg:inset-x-auto lg:inset-y-0 lg:right-full lg:h-auto lg:w-10"
							>
								<span className="lg:hidden">↓</span>
								<span className="hidden lg:inline">→</span>
							</span>
						)}
						<span
							className={`flex grow items-center justify-center rounded-md border p-4 text-center ${isPerson ? "border-accent-text text-accent-text" : "border-border-medium"}`}
						>
							{name}
						</span>
					</li>
				))}
			</ol>
			<TextLink href="/work/" arrow>
				How I use the same method at work
			</TextLink>
		</SystemSection>
	);
}
