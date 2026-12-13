import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
	return <BarePage title="Work" />;
}
