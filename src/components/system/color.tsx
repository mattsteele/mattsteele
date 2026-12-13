import { SystemSection } from "@/components/system/system-section";
import { COLOR_TOKEN_COUNT, RAMPS } from "@/lib/tokens";

export function Color() {
	return (
		<SystemSection id="color" className="flex flex-col gap-6">
			<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
				<h2 className="text-h2-compact text-text-strong">Color</h2>
				<p className="font-mono text-caption text-text-muted">
					{RAMPS.length} ramps · {COLOR_TOKEN_COUNT} theme tokens · light
					mirrors dark
				</p>
			</div>
			{RAMPS.map(({ name, shades }) => (
				<div key={name} className="flex flex-col gap-2">
					<h3 className="font-mono text-caption">{name}</h3>
					<ul className="grid grid-cols-5 gap-2 md:grid-cols-10">
						{shades.map((shade) => (
							<li key={shade} className="flex flex-col gap-1">
								{/* The only place that shows the palette itself. */}
								<div
									className="h-12 rounded-md border border-border-medium"
									style={{ backgroundColor: `var(--${name}-${shade})` }}
								/>
								<span className="font-mono text-caption text-text-muted">
									{shade}
								</span>
							</li>
						))}
					</ul>
				</div>
			))}
		</SystemSection>
	);
}
