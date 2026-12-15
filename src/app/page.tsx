import { FinishedWork } from "@/components/home/finished-work";
import { Hero } from "@/components/home/hero";
import { StructuredData } from "@/components/home/structured-data";
import { Timeline } from "@/components/home/timeline";
import { WorkAreas } from "@/components/home/work-areas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	description:
		"I build the building blocks designers and developers ship with: accessible components, docs and icons, built faster with AI that follows my rules.",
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
