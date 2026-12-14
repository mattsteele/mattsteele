import type { Metadata } from "next";
import { FileViewer } from "@/components/agents/file-viewer";
import { getSteeringFile } from "@/lib/steering";

export const metadata: Metadata = { title: "Steering files" };

export default function AgentsPage() {
	return <FileViewer file={getSteeringFile("")} />;
}
