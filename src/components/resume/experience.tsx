import { Month } from "@/components/resume/month";
import { ResumeSection } from "@/components/resume/resume-section";
import { ROLES } from "@/lib/resume";

export function Experience() {
	return (
		<ResumeSection id="experience" title="Experience">
			<ol className="flex flex-col gap-10 print:gap-4">
				{ROLES.map(({ title, company, location, start, end, points }) => (
					<li
						key={start}
						className="grid break-inside-avoid gap-x-6 gap-y-2 md:grid-cols-4 print:grid-cols-4"
					>
						<p className="font-mono text-caption text-text-muted md:pt-1">
							<Month value={start} /> –{" "}
							{end ? <Month value={end} /> : "Present"}
						</p>
						<div className="flex flex-col gap-3 md:col-span-3 print:col-span-3 print:gap-1">
							<div>
								<h3 className="text-lead font-semibold text-text-strong print:text-body">
									{title}
								</h3>
								<p className="text-ui text-text-secondary">
									{[company, location].filter(Boolean).join(" · ")}
								</p>
							</div>
							{points && (
								<ul className="flex list-disc flex-col gap-2 pl-5 text-ui marker:text-text-muted print:gap-1">
									{points.map((point) => (
										<li key={point}>{point}</li>
									))}
								</ul>
							)}
						</div>
					</li>
				))}
			</ol>
		</ResumeSection>
	);
}
