import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";

export const metadata: Metadata = {
	title: "Page not found",
};

export default function NotFound() {
	return (
		<Container className="flex flex-col gap-3 py-section">
			<h1 className="text-h1 text-text-strong">Page not found</h1>
			<p>
				<Link
					href="/"
					className="text-accent-text underline transition-colors hover:text-accent-text-hover"
				>
					Home
				</Link>
			</p>
		</Container>
	);
}
