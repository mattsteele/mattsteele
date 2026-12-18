import { SplitSection } from "@/components/split-section";

/** The documentation application: the one place its story is told in full. */
export function TheApplication() {
	return (
		<SplitSection id="application" title="The application">
			<p>
				The documentation application is where designers and developers learn
				the system. I rebuilt it by hand, moving it from Vue to Next.js, React
				and TypeScript, then made it safe to change: its first automated tests,
				build checks that fail when content or links break, and a faster search
				and build pipeline.
			</p>
		</SplitSection>
	);
}
