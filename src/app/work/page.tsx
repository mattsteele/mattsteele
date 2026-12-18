import { Approach } from "@/components/case-study/approach";
import { CaseStudyIntro } from "@/components/case-study/case-study-intro";
import { InPublic } from "@/components/case-study/in-public";
import { MethodDiagram } from "@/components/case-study/method-diagram";
import { TheApplication } from "@/components/case-study/the-application";
import { SplitSection } from "@/components/split-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "How I steer AI across a design system",
	description:
		"Left alone, agents drift from the system. Steering files and North Star conventions keep their output on-system, and the team reviews every change.",
	path: "/work/",
});

export default function WorkPage() {
	return (
		<>
			<CaseStudyIntro />
			<SplitSection id="problem" title="The problem">
				<p>
					Agents write plausible code that ignores tokens, conventions and the
					docs that go with them.
				</p>
			</SplitSection>
			<Approach />
			<MethodDiagram />
			<TheApplication />
			<SplitSection id="outcome" title="The outcome">
				<p>
					At work, the contributor workflow means designers publish faster, more
					of them contribute, and support questions dropped. In public, this
					site is built with AI agents under the same rules: it passes
					accessibility checks in both themes, is built to score 100 in
					Lighthouse, and every change is reviewed before release.
				</p>
			</SplitSection>
			<InPublic />
		</>
	);
}
