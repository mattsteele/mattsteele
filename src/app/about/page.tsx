import { AboutIntro } from "@/components/about/about-intro";
import { Career } from "@/components/about/career";
import { Skills } from "@/components/about/skills";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "About",
	description:
		"Engineer by trade, designer by training. I’m a senior software engineer on the design systems team at a large enterprise.",
	path: "/about/",
});

export default function AboutPage() {
	return (
		<>
			<AboutIntro />
			<Career />
			<Skills />
		</>
	);
}
