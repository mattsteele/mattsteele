import { ExternalArrow } from "@/components/external-arrow";
import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";
import { STEERING_FILES } from "@/lib/steering";

export function Files() {
	return (
		<SystemSection id="files" className="flex flex-col gap-6">
			<SystemHeading
				title="The files"
				note="AGENTS.md is the briefing; .steering/ holds the detail"
			/>
			<ul className="divide-y divide-border rounded-lg border border-border bg-surface font-mono text-label">
				{STEERING_FILES.map(({ path, about, href }) => (
					<li key={path}>
						<a
							href={href}
							className="flex min-h-target flex-wrap items-center justify-between gap-x-3 rounded-lg px-5 py-3 text-text-strong transition-colors hover:text-accent-text"
						>
							<span>
								{path}
								<ExternalArrow />
							</span>
							<span className="text-text-muted">{about}</span>
						</a>
					</li>
				))}
			</ul>
		</SystemSection>
	);
}
