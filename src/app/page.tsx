import { FinishedWork } from "@/components/home/finished-work";
import { Hero } from "@/components/home/hero";
import { Timeline } from "@/components/home/timeline";
import { WorkAreas } from "@/components/home/work-areas";

export default function Home() {
	return (
		<>
			<Hero />
			<WorkAreas />
			<Timeline />
			<FinishedWork />
		</>
	);
}
