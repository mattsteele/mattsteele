import type { Metadata } from "next";
import { BarePage } from "@/components/bare-page";

export const metadata: Metadata = { title: "Notes" };

export default function NotesPage() {
	return <BarePage title="Notes" />;
}
