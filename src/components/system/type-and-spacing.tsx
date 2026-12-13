import { SystemSection } from "@/components/system/system-section";

// Whole class names, so Tailwind can find them.
const SPACES = [
	{ size: 4, width: "w-1" },
	{ size: 8, width: "w-2" },
	{ size: 16, width: "w-4" },
	{ size: 24, width: "w-6" },
	{ size: 32, width: "w-8" },
	{ size: 48, width: "w-12" },
	{ size: 80, width: "w-20" },
	{ size: 112, width: "w-28" },
];

export function TypeAndSpacing() {
	return (
		<SystemSection className="grid gap-12 md:grid-cols-2 md:gap-grid">
			<div className="flex flex-col gap-4">
				<h2 className="text-h2-compact text-text-strong">Type</h2>
				<p className="font-mono text-h2 font-normal text-text-strong uppercase">
					Matt Steele
				</p>
				<p className="text-h3 text-text-strong">Geist, for reading</p>
				<p className="font-mono text-label text-accent-text">
					Geist Mono, for labels · 400 / 600
				</p>
			</div>
			<div className="flex flex-col gap-4">
				<h2 className="text-h2-compact text-text-strong">Spacing</h2>
				<ul className="flex flex-col gap-2">
					{SPACES.map(({ size, width }) => (
						<li key={size} className="flex items-center gap-5">
							<span className="w-12 font-mono text-caption text-text-muted">
								{size}
							</span>
							<span className={`h-3 bg-border-strong ${width}`} />
						</li>
					))}
				</ul>
			</div>
		</SystemSection>
	);
}
