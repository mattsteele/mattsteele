import Link from "next/link";
import type { ReactNode } from "react";

type LadderStepProps = {
	href: string;
	/** The step's background, such as "bg-ladder-1". */
	color: string;
	children: ReactNode;
};

/** One step of the footer ladder. The steps touch, so the ring sits inside. */
export function LadderStep({ href, color, children }: LadderStepProps) {
	return (
		<Link
			href={href}
			className={`relative block p-4 text-center font-mono text-caption tracking-caps text-on-ladder uppercase -outline-offset-8 focus-ring-inverse after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:bg-ladder-bar after:transition-transform after:duration-md hover:after:scale-x-100 focus-visible:after:scale-x-100 md:text-label ${color}`}
		>
			{children}
		</Link>
	);
}
