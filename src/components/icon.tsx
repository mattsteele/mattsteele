import { ICONS, type IconName } from "@/lib/icons";

type IconProps = { name: IconName; className?: string };

/**
 * An icon from the set. The stroke stays the same width at every size.
 * Decorative: the control around it has the name.
 */
export function Icon({ name, className = "size-icon" }: IconProps) {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.5}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path vectorEffect="non-scaling-stroke" d={ICONS[name]} />
		</svg>
	);
}
