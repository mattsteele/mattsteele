import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { Sketchbook } from "@/components/about/sketchbook";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
	return (
		<>
			<AboutIntro />
			<Sketchbook />
		</>
	);
}
