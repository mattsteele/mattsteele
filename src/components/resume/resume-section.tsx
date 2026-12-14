import type { ReactNode } from "react";
import { Container } from "@/components/container";

type ResumeSectionProps = { id: string; title: string; children: ReactNode };

/** A section of /resume: the title on the left, the content beside it. */
export function ResumeSection({ id, title, children }: ResumeSectionProps) {
	return (
		<section id={id}>
			<Container className="grid gap-6 border-t border-border py-12 lg:grid-cols-4 lg:gap-12 print:gap-3 print:py-5">
				<h2 className="text-h2-compact text-text-strong print:text-h3">
					{title}
				</h2>
				<div className="lg:col-span-3">{children}</div>
			</Container>
		</section>
	);
}
