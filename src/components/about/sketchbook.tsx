import { Container } from "@/components/container";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { SectionHeading } from "@/components/section-heading";
import { TextLink } from "@/components/text-link";

const SKETCHES = [1, 2, 3, 4];

export function Sketchbook() {
	return (
		<section id="sketchbook">
			<Container className="flex flex-col gap-content pb-14 md:pb-24">
				<div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
					<SectionHeading label="sketchbook" title="Design, by hand" compact>
						The design training still shows up in the work. I drew the
						self-portrait above and the icon set on this site.
					</SectionHeading>
					<div className="shrink-0">
						<TextLink href="/system/icons/" arrow>
							See the icons
						</TextLink>
					</div>
				</div>
				<ul className="grid grid-cols-2 gap-grid lg:grid-cols-4">
					{SKETCHES.map((sketch) => (
						<li key={sketch}>
							<ImagePlaceholder
								label="Sketch or process work"
								className="aspect-4/3"
							/>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
