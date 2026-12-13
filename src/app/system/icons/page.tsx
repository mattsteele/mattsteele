import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "Icons" };

export default function IconsPage() {
	return <BarePage title="Icons" />;
}
