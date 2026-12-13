import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "System" };

export default function SystemPage() {
	return <BarePage title="System" />;
}
