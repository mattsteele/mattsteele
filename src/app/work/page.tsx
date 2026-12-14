import type { Metadata } from "next";
import { BuiltInPublic } from "@/components/work/built-in-public";
import { EarlierWork } from "@/components/work/earlier-work";
import { FeaturedCaseStudy } from "@/components/work/featured-case-study";
import { Principles } from "@/components/work/principles";
import { WorkIntro } from "@/components/work/work-intro";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
	return (
		<>
			<WorkIntro />
			<FeaturedCaseStudy />
			<Principles />
			<BuiltInPublic />
			<EarlierWork />
		</>
	);
}
