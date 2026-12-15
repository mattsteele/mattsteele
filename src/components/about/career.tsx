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
		title: "Design, prototype, test, repeat",
		role: "Senior Software Engineer · Prototyping",
		text: "Three years in a tight loop: design an idea, build a working prototype in Vue or Angular, test it, learn, and go again, with UX and accessibility built in from the start. That loop still shapes how I work on the system.",
	},
	{
		when: "2020–now",
		title: "The documentation site, with the team",
		role: "Senior Software Engineer · design systems team",
		text: "I built and run the system’s documentation site, help designers contribute to it, and use AI agents kept on-system by rules and checks I wrote.",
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
