import { FinishedWork } from "@/components/home/finished-work";
import { Hero } from "@/components/home/hero";
import { StructuredData } from "@/components/home/structured-data";
import { Timeline } from "@/components/home/timeline";
import { WorkAreas } from "@/components/home/work-areas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	description:
		"I'm a senior software engineer on an enterprise design systems team. I rebuilt and run the system's application, and set up its AI workflows.",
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
