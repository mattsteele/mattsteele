import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PAGES } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-section md:gap-6 md:pt-28">
			<p className="font-mono text-caption text-accent-text md:text-label">
				~/404
			</p>
			<h1 className="text-h1 text-text-strong">Page not found</h1>
			<nav aria-label="Pages" className="pt-4">
				<ul className="border-t border-border">
					{[{ href: "/", label: "Home" }, ...PAGES].map(({ href, label }) => (
						<li key={href}>
							<Link
								href={href}
								className="flex justify-between border-b border-border py-4 text-body text-text-strong transition-colors hover:border-accent-text md:text-lead"
							>
								{label}
								<span aria-hidden="true" className="text-text-muted">
									→
								</span>
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</Container>
	);
}
