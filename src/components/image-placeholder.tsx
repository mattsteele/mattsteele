type ImagePlaceholderProps = { label: string; className: string };

/** Holds the space for an image that isn't ready. Replace before launch. */
export function ImagePlaceholder({ label, className }: ImagePlaceholderProps) {
	return (
		<div
			className={`flex items-center justify-center rounded-lg border border-border-medium bg-surface p-4 text-center text-label text-text-muted ${className}`}
		>
			[{label}]
		</div>
	);
}
