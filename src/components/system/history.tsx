import Image, { type StaticImageData } from "next/image";
import siteV5 from "@/assets/versions/site-v5.webp";
import siteV6 from "@/assets/versions/site-v6.webp";
import siteV7 from "@/assets/versions/site-v7.webp";
import siteV8 from "@/assets/versions/site-v8.webp";
import siteV9Dark from "@/assets/versions/site-v9-dark.webp";
import siteV9Light from "@/assets/versions/site-v9-light.webp";
import { ExternalArrow } from "@/components/external-arrow";
import { SystemSection } from "@/components/system/system-section";
import { TextLink } from "@/components/text-link";
import { GITHUB_URL } from "@/lib/site";

type Entry = {
	date: string;
	/** Only for an entry that starts a new version. */
	version?: string;
	text: string;
	screenshot?: {
		image: StaticImageData;
		/** Shown in the dark theme instead of image. */
		darkImage?: StaticImageData;
		alt: string;
	};
	source?: { label: string; href: string };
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
		text: "Rebuilt in Astro and Tailwind on Cloudflare, with a dark mode, monospace type and the footer in rose and slate.",
		screenshot: {
			image: siteV9Light,
			darkImage: siteV9Dark,
			alt: "Version 9 of the site: MATT STEELE in a monospace face above a stepped footer menu",
		},
		source: {
			label: "Source: archive/v9",
			href: `${GITHUB_URL}/mattsteele/tree/archive/v9`,
		},
	},
	{
		date: "Early 2021",
		text: "Added a résumé. “Web Developer” became “Software Engineer.”",
	},
	{
		date: "March 2019",
		text: "Moved from matt-steele.com to mattsteele.dev, and from Statamic to Eleventy on Netlify.",
	},
	{
		date: "January 2019",
		version: "v8",
		text: "Back to Statamic, with a shorter site and no more freelance work.",
		screenshot: {
			image: siteV8,
			alt: "Version 8 of the site: MATT STEELE, Software Engineer, above a footer menu stepping from red to navy",
		},
	},
	{
		date: "October 2017",
		text: "Rebuilt the WordPress theme and kept the design.",
	},
	{
		date: "By October 2015",
		version: "v7",
		text: "Back to WordPress, to find freelance clients. Red into navy, with the first stepped footer and the bar that grows across it on hover.",
		screenshot: {
			image: siteV7,
			alt: "Version 7 of the site: MATT STEELE with red and navy header stripes and the headline Design + Code for Agencies + Entrepreneurs",
		},
	},
	{
		date: "By March 2014",
		version: "v6",
		text: "Moved to Statamic: a white page with red and navy stripes, a blog, recent work and a contact form.",
		screenshot: {
			image: siteV6,
			alt: "Version 6 of the site: a white page with a red and navy header stripe, a photo of Matt and a blog post",
		},
	},
	{
		date: "By May 2013",
		version: "v5",
		text: "Moved to ExpressionEngine: a blog-first site set in Bebas Neue, with a post every month about what I’d been working on.",
		screenshot: {
			image: siteV5,
			alt: "Version 5 of the site: a blue header with MATT STEELE in bold condensed type above a blog post",
		},
	},
	{
		date: "May 2012",
		text: "Relaunched as a one-page WordPress blog, built to learn responsive design.",
	},
];

const IMAGE_CLASS =
	"aspect-4/3 w-full rounded-lg border border-border object-cover";

function Screenshot({
	image,
	darkImage,
	alt,
}: NonNullable<Entry["screenshot"]>) {
	return (
		<div>
			<Image
				src={image}
				alt={alt}
				className={`${IMAGE_CLASS} ${darkImage ? "dark:hidden" : ""}`}
			/>
			{darkImage && (
				<Image
					src={darkImage}
					alt={alt}
					className={`${IMAGE_CLASS} hidden dark:block`}
				/>
			)}
		</div>
	);
}

export function History() {
	return (
		<SystemSection id="history" className="flex flex-col gap-6 md:pb-28">
			<div className="flex max-w-lead flex-col gap-2">
				<h2 className="text-h2-compact text-text-strong">History</h2>
				<p className="text-text-muted">
					I&apos;ve rebuilt this site nine times. This is a rough timeline,
					pieced together from git and the Wayback Machine.
				</p>
			</div>
			<ol className="flex flex-col gap-10 border-l border-border pl-5 md:pl-8">
				{ENTRIES.map(({ date, version, text, screenshot, source }) => (
					<li
						key={date}
						className="grid gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4"
					>
						<div className="flex max-w-lead flex-col items-start gap-2 sm:col-span-2 lg:col-span-3">
							<h3 className="font-mono text-caption text-accent-text">
								{version ? `${date} · ${version}` : date}
							</h3>
							<p className="text-ui">{text}</p>
							{source && (
								<p className="font-mono text-caption">
									<TextLink href={source.href}>
										{source.label}
										<ExternalArrow />
									</TextLink>
								</p>
							)}
						</div>
						{screenshot && <Screenshot {...screenshot} />}
					</li>
				))}
			</ol>
			<p className="font-mono text-caption text-text-muted">
				v1–v4 · before mid-2013 · not archived, apart from an unstyled 2012
				WordPress capture
			</p>
		</SystemSection>
	);
}
