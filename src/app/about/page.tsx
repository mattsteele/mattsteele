import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
	return <BarePage title="About" />;
}
