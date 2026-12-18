import { SplitSection } from "@/components/split-section";

/** The documentation application: the one place its story is told in full. */
export function TheApplication() {
	return (
		<SplitSection id="application" title="The application">
			<p>
				The documentation application is where designers and developers learn
				the system. It was rebuilt in Next.js, React and TypeScript, then made
				safe to change, with automated tests and build checks.
			</p>
		</SplitSection>
	);
}
