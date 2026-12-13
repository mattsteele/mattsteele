type SpecListProps = { rows: { name: string; value: string }[] };

/** Rows of a name and its value, with lines between them. */
export function SpecList({ rows }: SpecListProps) {
	return (
		<dl className="border-t border-border">
			{rows.map(({ name, value }) => (
				<div
					key={name}
					className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-4"
				>
					<dt className="text-ui">{name}</dt>
					<dd className="font-mono text-label text-text-muted">{value}</dd>
				</div>
			))}
		</dl>
	);
}
