import { Container } from "@/components/container";
import { Experience } from "@/components/resume/experience";
import { Month } from "@/components/resume/month";
import { ResumeIntro } from "@/components/resume/resume-intro";
import { SplitSection } from "@/components/split-section";
import { SkillList } from "@/components/skill-list";
import { EDUCATION, SKILLS, SUMMARY, UPDATED } from "@/lib/resume";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "Résumé",
	description:
		"The résumé of Matt Steele, Senior Software Engineer in Denver, with a PDF to download.",
	path: "/resume/",
});

export default function ResumePage() {
	return (
		<>
			<ResumeIntro />
			<SplitSection id="summary" title="Summary">
				<div className="flex flex-col gap-4 print:gap-2">
					{SUMMARY.map((text) => (
						<p key={text}>{text}</p>
					))}
				</div>
			</SplitSection>
			<Experience />
			<SplitSection id="skills" title="Skills">
				<SkillList skills={SKILLS} />
			</SplitSection>
			<SplitSection id="education" title="Education">
				<h3 className="text-lead font-semibold text-text-strong print:text-body">
					{EDUCATION.degree}
				</h3>
				<p className="text-ui text-text-secondary">
					{EDUCATION.school} · {EDUCATION.location}
				</p>
			</SplitSection>
			<Container className="pb-12 print:pb-0">
				<p className="font-mono text-caption text-text-muted">
					Last updated <Month value={UPDATED} />
				</p>
			</Container>
		</>
	);
}
