import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { TextLink } from "@/components/text-link";

const CHAPTERS = [
	{
		when: "BFA",
		title: "Design background",
		text: "Broad design training, history and theory included. It still shapes how I see the work.",
	},
	{
		when: "2013–2017",
		title: "Agency and client work",
		text: "Building websites side by side with designers at Denver agencies, ending as a senior web developer at Clover Partners.",
	},
	{
		when: "2017–now",
		title: "In-house, at enterprise scale",
		text: "Three years prototyping new product ideas in code, then design systems since 2020: rebuilding and modernizing the system’s application, and its AI workflows.",
		isCurrent: true,
	},
];

export function Timeline() {
	return (
		<section>
			<Container className="grid gap-8 pt-section lg:grid-cols-4 lg:gap-12">
				<div className="flex flex-col items-start gap-5">
					<SectionHeading label="a brief timeline" title="The short version">
						Trained in design, then 10+ years in software engineering. Both go
						into everything I build.
					</SectionHeading>
					<TextLink href="/about/" arrow>
						The full story
					</TextLink>
				</div>
				<ol className="self-start border-l border-border lg:col-span-3">
					{CHAPTERS.map(({ when, title, text, isCurrent }) => (
						<li
							key={when}
							className="flex flex-col gap-1 pb-6 pl-5 last:pb-0 md:flex-row md:items-baseline md:gap-12 md:pb-8 md:pl-8"
						>
							<p
								className={`shrink-0 font-mono text-caption md:w-28 md:text-label ${isCurrent ? "text-accent-text" : "text-text-muted"}`}
							>
								{when}
							</p>
							<div className="flex flex-col gap-1">
								<h3 className="text-body font-semibold text-text-strong md:text-lead">
									{title}
								</h3>
								<p className="text-ui text-text-muted">{text}</p>
							</div>
						</li>
					))}
				</ol>
			</Container>
		</section>
	);
}
