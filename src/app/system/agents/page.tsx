import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "Steering files" };

export default function AgentsPage() {
	return <BarePage title="Steering files" />;
}
