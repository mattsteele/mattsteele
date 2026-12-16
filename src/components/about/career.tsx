import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const CHAPTERS = [
	{
		when: "BFA",
		title: "Design background",
		role: "BFA · design history, theory and practice",
		text: "Broad design training, from history and theory to practice. It was a long time ago, but it still shapes how I see the work.",
	},
	{
		when: "2013–2017",
		title: "Agency and client work",
		role: "Q Digital Studio · Brand Iron · Clover Partners",
		text: "Websites and web applications for agency clients, built side by side with designers, from first designs to launch.",
	},
	{
		when: "2017–2020",
		title: "Ideas into working prototypes",
		role: "Senior Software Engineer · Prototyping",
		text: "Designers brought ideas; I turned them into working applications fast, in Vue or Angular, with controls to switch features on and off and data loaded in. They were tested for usability and accessibility with professional testers and accessibility architects, and senior leaders used them to decide what shipped.",
	},
	{
		when: "2020–now",
		title: "The system’s application, with the team",
		role: "Senior Software Engineer · design systems team",
		text: "I rebuilt the system’s documentation application and keep it modern, tested and released every month. I help designers contribute to it, and set up the AI workflows that I and other contributors use.",
		isCurrent: true,
	},
];

export function Career() {
	return (
		<section id="career" className="border-t border-border bg-surface">
			<Container className="flex flex-col gap-content py-14 md:py-24">
				<SectionHeading label="career" title="From design to design systems" />
				<ol className="grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
					{CHAPTERS.map(({ when, title, role, text, isCurrent }, index) => (
						<li
							key={when}
							className={`flex flex-col gap-3 rounded-lg border border-t-4 bg-bg p-card ${isCurrent ? "border-accent-text" : "border-border border-t-border-strong"}`}
						>
							<p
								className={`font-mono text-caption ${isCurrent ? "text-accent-text" : "text-text-muted"}`}
							>
								0{index + 1} · {when}
							</p>
							<h3 className="text-body font-semibold text-text-strong md:text-lead">
								{title}
							</h3>
							<p className="text-label text-text-secondary">{role}</p>
							<p className="text-small text-text-secondary">{text}</p>
						</li>
					))}
				</ol>
			</Container>
		</section>
	);
}
