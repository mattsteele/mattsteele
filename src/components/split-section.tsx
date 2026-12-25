import type { ReactNode } from "react";
import { Container } from "@/components/container";

type SplitSectionProps = { id: string; title: string; children: ReactNode };

/** A section with its title on the left and the content beside it. */
export function SplitSection({ id, title, children }: SplitSectionProps) {
	return (
		<section id={id}>
			<Container>
				{/* The line sits inside the padding, so it lines up with the text. */}
				<div className="grid gap-6 border-t border-border py-12 lg:grid-cols-4 lg:gap-12 print:gap-3 print:py-5">
					<h2 className="text-h2-compact text-text-strong print:text-h3">
						{title}
					</h2>
					<div className="lg:col-span-3">{children}</div>
				</div>
			</Container>
		</section>
	);
}
