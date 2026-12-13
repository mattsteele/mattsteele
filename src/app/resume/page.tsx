import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "Résumé" };

export default function ResumePage() {
	return <BarePage title="Résumé" />;
}
