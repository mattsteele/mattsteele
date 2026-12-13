import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Page not found",
};

export default function NotFound() {
	return (
		<main id="main">
			<h1 className="font-mono">Page not found</h1>
			<p>
				<Link href="/">Home</Link>
			</p>
		</main>
	);
}
