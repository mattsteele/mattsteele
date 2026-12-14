import type { Metadata } from "next";
import { FileViewer } from "@/components/agents/file-viewer";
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
	const { path } = getSteeringFile((await params).file);
	return { title: `${path} · Steering files` };
}

export default async function SteeringFilePage({ params }: Props) {
	return <FileViewer file={getSteeringFile((await params).file)} />;
}
