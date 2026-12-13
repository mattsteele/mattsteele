import Link from "next/link";
import type { ReactNode } from "react";

type LinkCardProps = {
	href: string;
	label: string;
	title: ReactNode;
	children: ReactNode;
	/** "compact" is for cards on a surface-colored section. */
	variant?: keyof typeof VARIANTS;
};

const VARIANTS = {
	default: { card: "gap-card-gap bg-surface p-card", title: "text-h3" },
	compact: {
		card: "gap-2 bg-bg px-card py-6",
		title: "text-lead font-semibold",
	},
};

/**
 * A card that is one large link. Only the title is the link's name, so screen
 * readers don't read the whole card.
 */
export function LinkCard({
	href,
	label,
	title,
	children,
	variant = "default",
}: LinkCardProps) {
	const styles = VARIANTS[variant];

	return (
		<li
			className={`relative flex flex-col rounded-lg border border-border transition-colors hover:border-accent-text ${styles.card}`}
		>
			<p className="font-mono text-caption text-accent-text">{label}</p>
			<h3 className={`text-text-strong ${styles.title}`}>
				{/* ::after covers the card, so all of it can be clicked. */}
				<Link href={href} className="after:absolute after:inset-0">
					{title}
				</Link>
			</h3>
			<p className="text-ui text-text-secondary">{children}</p>
		</li>
	);
}
