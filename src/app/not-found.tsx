import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Page not found",
};

export default function NotFound() {
	return (
		<main
			id="main"
			className="mx-auto flex max-w-page flex-col gap-3 px-gutter py-section"
		>
			<h1 className="text-h1 text-text-strong">Page not found</h1>
			<p>
				<Link
					href="/"
					className="text-accent-text underline transition-colors hover:text-accent-text-hover"
				>
					Home
				</Link>
			</p>
		</main>
	);
}
