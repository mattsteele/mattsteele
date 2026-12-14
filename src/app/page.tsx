import { FinishedWork } from "@/components/home/finished-work";
import { Hero } from "@/components/home/hero";
import { StructuredData } from "@/components/home/structured-data";
import { Timeline } from "@/components/home/timeline";
import { WorkAreas } from "@/components/home/work-areas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	description:
		"I work where design meets engineering, helping build and grow an enterprise design system, and steering the AI agents that keep it moving.",
	path: "/",
});

export default function Home() {
	return (
		<>
			<StructuredData />
			<Hero />
			<WorkAreas />
			<Timeline />
			<FinishedWork />
		</>
	);
}
