import { Container } from "@/components/container";
import { TextLink } from "@/components/text-link";
import { ICON_NAMES } from "@/lib/icons";
import { VERSION } from "@/lib/version";

export function IconsIntro() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-10 md:gap-6 md:pt-28 md:pb-16">
				<p className="font-mono text-caption text-accent-text md:text-label">
					<TextLink href="/system/">~/system</TextLink>/icons
				</p>
				<h1 className="max-w-heading text-h1 text-text-strong">Icons</h1>
				<p className="max-w-lead text-lead text-text-secondary">
					A small set Claude drew for this site, with the same rules I use for
					icon systems at work: one grid, one stroke, one way to color them.
				</p>
				<ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-label text-text-muted">
					<li className="text-text-strong">{ICON_NAMES.length} icons</li>
					<li>SVG · currentColor</li>
					<li>{VERSION}</li>
					<li>
						<a
							href="/system/icons/mattsteele-icons.zip"
							download
							className="underline-grow text-accent-text hover:text-accent-text-hover"
						>
							Download all (.zip)
						</a>
					</li>
				</ul>
			</Container>
		</section>
	);
}
