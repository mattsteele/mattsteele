import { SystemSection } from "@/components/system/system-section";

type Entry = {
	date: string;
	/** Only for an entry that starts a new version. */
	version?: string;
	text: string;
};

// Newest first. Dates come from git and the Wayback Machine, so some are the
// first time a version was seen, not the day it launched.
const ENTRIES: Entry[] = [
	{
		date: "[DATE]",
		version: "v10",
		text: "Redesigned in Next.js, in the open, with its own design system and the rules AI agents follow.",
	},
	{
		date: "July 2026",
		text: "First steering files for AI agents, and a stricter security policy.",
	},
	{
		date: "October 2025",
		text: "New footer colors and favicon, and a round of performance work.",
	},
	{
		date: "April 2025",
		version: "v9",
		text: "Rebuilt in Astro and Tailwind, with a dark mode and monospace type.",
	},
	{
		date: "Early 2021",
		text: "Added a résumé. “Web Developer” became “Software Engineer.”",
	},
	{
		date: "March 2019",
		text: "Moved from matt-steele.com to mattsteele.dev, and from Statamic to Eleventy.",
	},
	{
		date: "January 2019",
		version: "v8",
		text: "Back to Statamic, with a shorter site and no more freelance work.",
	},
	{
		date: "October 2017",
		text: "Rebuilt the WordPress theme and kept the design.",
	},
	{
		date: "By October 2015",
		version: "v7",
		text: "Back to WordPress, to find freelance clients. The first stepped footer.",
	},
	{
		date: "By March 2014",
		version: "v6",
		text: "Moved to Statamic: a white page with red and navy stripes.",
	},
	{
		date: "By May 2013",
		version: "v5",
		text: "Moved to ExpressionEngine, with a post every month about what I’d been working on.",
	},
	{
		date: "May 2012",
		text: "Relaunched as a one-page WordPress blog, built to learn responsive design.",
	},
];

export function History() {
	return (
		<SystemSection id="history" className="flex flex-col gap-6">
			<div className="flex flex-col gap-2">
				<h2 className="text-h2-compact text-text-strong">History</h2>
				<p className="text-text-muted">
					A rough timeline, pieced together from git and the Wayback Machine.
				</p>
			</div>
			<ol className="flex flex-col gap-8 border-l border-border pl-5 md:pl-8">
				{ENTRIES.map(({ date, version, text }) => (
					<li key={date} className="flex max-w-lead flex-col gap-2">
						<h3 className="font-mono text-caption text-accent-text">
							{version ? `${date} · ${version}` : date}
						</h3>
						<p className="text-ui">{text}</p>
					</li>
				))}
			</ol>
		</SystemSection>
	);
}
