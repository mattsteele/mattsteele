import { FileViewer } from "@/components/agents/file-viewer";
import { NorthStar } from "@/components/agents/north-star";
import { getSteeringFile } from "@/lib/steering";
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
			<FileViewer file={getSteeringFile("")} />
			<NorthStar />
		</>
	);
}
