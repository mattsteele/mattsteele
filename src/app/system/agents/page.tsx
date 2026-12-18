import { AgentsIntro } from "@/components/agents/agents-intro";
import { Files } from "@/components/agents/files";
import { Loop } from "@/components/agents/loop";
import { NorthStar } from "@/components/agents/north-star";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "Steering files",
	description:
		"This site is built and maintained with AI agents. These are the files that steer them, published as they are.",
	path: "/system/agents/",
});

export default function AgentsPage() {
	return (
		<>
			<AgentsIntro />
			<Files />
			<NorthStar />
			<Loop />
		</>
	);
}
