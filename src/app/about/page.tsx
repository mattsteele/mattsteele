import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { Career } from "@/components/about/career";
import { People } from "@/components/about/people";
import { Sketchbook } from "@/components/about/sketchbook";
import { Skills } from "@/components/about/skills";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
	return (
		<>
			<AboutIntro />
			<Sketchbook />
			<Career />
			<People />
			<Skills />
		</>
	);
}
