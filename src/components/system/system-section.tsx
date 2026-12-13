import type { ReactNode } from "react";
import { Container } from "@/components/container";

type SystemSectionProps = {
	id?: string;
	className?: string;
	children: ReactNode;
};

/** A section of /system, with a line above it. */
export function SystemSection({
	id,
	className = "",
	children,
}: SystemSectionProps) {
	return (
		<section id={id}>
			<Container className={`border-t border-border py-12 ${className}`}>
				{children}
			</Container>
		</section>
	);
}
