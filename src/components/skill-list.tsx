/** Skills as outlined tiles in two columns. Smaller and closer together on paper. */
export function SkillList({ skills }: { skills: readonly string[] }) {
	return (
		<ul className="grid gap-3 font-mono text-label sm:grid-cols-2 print:grid-cols-2 print:gap-2 print:text-caption">
			{skills.map((skill) => (
				<li
					key={skill}
					className="rounded-md border border-border px-5 py-4 print:px-3 print:py-2"
				>
					{skill}
				</li>
			))}
		</ul>
	);
}
