import { Container } from "@/components/container";

const SITES = [
	"ACES · International Society of Editors",
	"United Slings & Lifting · eCommerce",
	"OREA · Oklahoma Retired Educators Association",
	"White & Weddle · Oklahoma City Trial Lawyers",
	"Fly Brothers · Helicopter Flight School",
];

/** v9's project pages redirect to this id. See public/_redirects. */
export function EarlierWork() {
	return (
		<section id="earlier-work">
			<Container className="grid gap-8 pt-14 pb-section md:pt-20 lg:grid-cols-4 lg:gap-12">
				<div className="flex flex-col gap-3">
					<h2 className="text-h2-compact text-text-strong">Earlier work</h2>
					<p className="text-text-muted">
						Client websites I built at Clover Partners, 2016–2017, kept for the
						record. Old project pages redirect here.
					</p>
				</div>
				<ul className="self-start border-t border-border font-mono text-small lg:col-span-3">
					{SITES.map((site) => (
						<li key={site} className="border-b border-border py-4">
							{site}
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
