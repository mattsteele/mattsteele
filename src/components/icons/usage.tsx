import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";

export function Usage() {
	return (
		<SystemSection id="usage" className="flex flex-col gap-6">
			<SystemHeading title="Usage" />
			<div className="grid gap-grid md:grid-cols-2">
				<div className="flex flex-col gap-3 rounded-lg border border-t-4 border-border border-t-border-strong bg-surface p-card">
					<h3 className="font-mono text-caption text-text-muted">do</h3>
					<p>
						Pair an icon with a visible label. Give every icon-only button an{" "}
						<code className="font-mono">aria-label</code> and a 44 px target.
					</p>
				</div>
				<div className="flex flex-col gap-3 rounded-lg border border-t-4 border-border border-t-accent-text bg-surface p-card">
					<h3 className="font-mono text-caption text-accent-text">
						don&apos;t
					</h3>
					<p>
						Hard-code a color, scale the stroke with the icon, or use an icon as
						the only way to tell two states apart.
					</p>
				</div>
			</div>
		</SystemSection>
	);
}
