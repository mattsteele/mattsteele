import type { Metadata } from "next";
import { FeaturedCaseStudy } from "@/components/work/featured-case-study";
import { WorkIntro } from "@/components/work/work-intro";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
	return (
		<>
			<WorkIntro />
			<FeaturedCaseStudy />
		</>
	);
}
