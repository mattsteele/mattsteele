import { Approach } from "@/components/case-study/approach";
import { CaseStudyIntro } from "@/components/case-study/case-study-intro";
import { InPublic } from "@/components/case-study/in-public";
import { MethodDiagram } from "@/components/case-study/method-diagram";
import { SplitSection } from "@/components/split-section";
import { EarlierWork } from "@/components/work/earlier-work";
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
			<SplitSection id="outcome" title="The outcome">
				<p>
					This site is the proof: built with AI agents under these rules, it
					passes accessibility checks in both themes and scores 100 in
					Lighthouse on every page, and every change is reviewed before release.
				</p>
			</SplitSection>
			<InPublic />
			<EarlierWork />
		</>
	);
}
