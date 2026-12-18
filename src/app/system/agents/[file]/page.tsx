import type { Metadata } from "next";
import { FileViewer } from "@/components/agents/file-viewer";
import { NorthStar } from "@/components/agents/north-star";
import { pageMetadata } from "@/lib/metadata";
import { getSteeringFile, STEERING_FILES } from "@/lib/steering";

type Props = PageProps<"/system/agents/[file]">;

export const dynamicParams = false;

/** AGENTS.md has no slug: it is /system/agents/ itself. */
export function generateStaticParams() {
	return STEERING_FILES.filter(({ slug }) => slug).map(({ slug }) => ({
		file: slug,
	}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { path, href } = getSteeringFile((await params).file);
	return pageMetadata({
		title: `${path} · Steering files`,
		description: `${path}, one of the files that steer the AI agents building this site, published as it is.`,
		path: href,
	});
}

export default async function SteeringFilePage({ params }: Props) {
	const { file } = await params;
	return (
		<>
			<FileViewer file={getSteeringFile(file)} />
			{/* That page already shows the rules, as the file itself. */}
			{file !== "north-star" && <NorthStar />}
		</>
	);
}
