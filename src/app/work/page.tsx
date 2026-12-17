import { EarlierWork } from "@/components/work/earlier-work";
import { FeaturedCaseStudy } from "@/components/work/featured-case-study";
import { Principles } from "@/components/work/principles";
import { WorkIntro } from "@/components/work/work-intro";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "Work",
	description:
		"Most of my work is internal. Here’s how it gets done: one method in depth, a few principles, and earlier work.",
	path: "/work/",
});

export default function WorkPage() {
	return (
		<>
			<WorkIntro />
			<FeaturedCaseStudy />
			<Principles />
			<EarlierWork />
		</>
	);
}
