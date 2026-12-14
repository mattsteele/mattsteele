import { Approach } from "@/components/case-study/approach";
import { CaseStudyIntro } from "@/components/case-study/case-study-intro";
import { InPublic } from "@/components/case-study/in-public";
import { MethodDiagram } from "@/components/case-study/method-diagram";
import { SplitSection } from "@/components/split-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "How I steer AI across a design system",
	description:
		"Left alone, agents drift from the system. Steering files and North Star conventions keep their output on-system, and a person reviews every change.",
	path: "/work/steering-ai/",
});

export default function SteeringAiPage() {
	return (
		<>
			<CaseStudyIntro />
			<SplitSection id="problem" title="The problem">
				<div className="flex flex-col gap-4">
					<p>
						Agents write plausible code that ignores tokens, conventions and the
						docs that go with them.
					</p>
					<p>[One real example.]</p>
				</div>
			</SplitSection>
			<Approach />
			<MethodDiagram />
			<SplitSection id="outcome" title="The outcome">
				<p>[What changed, in terms you can verify.]</p>
			</SplitSection>
			<InPublic />
		</>
	);
}
