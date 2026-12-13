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

type Version = {
	name: string;
	years: string;
	title: string;
	text: string;
	alt: string;
	image: StaticImageData;
	/** Shown in the dark theme instead of image. */
	darkImage?: StaticImageData;
	source?: { label: string; href: string };
};

const VERSIONS: Version[] = [
	{
		name: "v9",
		years: "2025–2026",
		title: "Astro + Tailwind",
		text: "Dark mode, monospace type, the footer in rose and slate. mattsteele.dev on Cloudflare.",
		alt: "Version 9 of the site: MATT STEELE in a monospace face above a stepped footer menu",
		image: siteV9Light,
		darkImage: siteV9Dark,
		source: {
			label: "Source: archive/v9",
			href: `${GITHUB_URL}/mattsteele/tree/archive/v9`,
		},
	},
	{
		name: "v8",
		years: "2019–2025",
		title: "Eleventy on Netlify",
		text: "Launched in Statamic on matt-steele.com, then rebuilt in Eleventy on mattsteele.dev. From “web developer” to “Software Engineer.”",
		alt: "Version 8 of the site: MATT STEELE, Software Engineer, above a footer menu stepping from red to navy",
		image: siteV8,
	},
	{
		name: "v7",
		years: "2015–2019",
		title: "WordPress",
		text: "Red into navy, rebuilt in 2017. The first stepped footer, with an 8 px bar that grows on hover.",
		alt: "Version 7 of the site: MATT STEELE with red and navy header stripes and the headline Design + Code for Agencies + Entrepreneurs",
		image: siteV7,
	},
	{
		name: "v6",
		years: "2014–2015",
		title: "Statamic",
		text: "Web developer in Denver: blog, recent work and a contact form.",
		alt: "Version 6 of the site: a white page with a red and navy header stripe, a photo of Matt and a blog post",
		image: siteV6,
	},
	{
		name: "v5",
		years: "2013–2014",
		title: "Front-end developer",
		text: "A blog-first site set in Bebas Neue, with an illustrated nav.",
		alt: "Version 5 of the site: a blue header with MATT STEELE in bold condensed type above a blog post",
		image: siteV5,
	},
];

const IMAGE_CLASS = "aspect-4/3 w-full border-b border-border object-cover";

export function EarlierVersions() {
	return (
		<SystemSection
			id="earlier-versions"
			className="flex flex-col gap-6 md:pb-28"
		>
			<div className="flex flex-col gap-2">
				<h2 className="text-h2-compact text-text-strong">Earlier versions</h2>
				<p className="text-text-muted">
					I&apos;ve rebuilt this site nine times. The stepped footer, and the
					bar that grows across it on hover, first showed up in v7.
				</p>
			</div>
			<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
				{VERSIONS.map(
					({ name, years, title, text, alt, image, darkImage, source }) => (
						<li
							key={name}
							className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface"
						>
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
							<div className="flex flex-col items-start gap-2 p-5">
								<p className="font-mono text-caption text-accent-text">
									{name} · {years}
								</p>
								<h3 className="text-body font-semibold text-text-strong">
									{title}
								</h3>
								<p className="text-small text-text-secondary">{text}</p>
								{source && (
									<p className="font-mono text-caption">
										<TextLink href={source.href}>
											{source.label}
											<ExternalArrow />
										</TextLink>
									</p>
								)}
							</div>
						</li>
					),
				)}
			</ul>
			<p className="font-mono text-caption text-text-muted">
				v1–v4 · before mid-2013 · not archived, apart from an unstyled 2012
				WordPress capture
			</p>
		</SystemSection>
	);
}
