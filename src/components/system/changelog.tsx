import { SystemSection } from "@/components/system/system-section";

// Written from the commit messages at each release, newest first.
const RELEASES = [
	{
		version: "v10.0.0",
		date: "[DATE]",
		text: "The tenth version of this site, designed in the open in December 2026. Light and dark tokens, Geist type scale, 4 px spacing, ten components, and the stepped footer in rose and slate.",
	},
];

export function Changelog() {
	return (
		<SystemSection id="changelog" className="flex flex-col gap-6">
			<h2 className="text-h2-compact text-text-strong">Changelog</h2>
			<ol className="flex flex-col gap-8 border-l border-border pl-5 md:pl-8">
				{RELEASES.map(({ version, date, text }) => (
					<li key={version} className="flex max-w-lead flex-col gap-2">
						<h3 className="font-mono text-caption text-accent-text">
							{version} · {date}
						</h3>
						<p className="text-ui">{text}</p>
					</li>
				))}
			</ol>
		</SystemSection>
	);
}
