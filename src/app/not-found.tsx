import type { Metadata } from "next";
import { Container } from "@/components/container";
import { TextLink } from "@/components/text-link";

export const metadata: Metadata = {
	title: "Page not found",
};

export default function NotFound() {
	return (
		<Container className="flex flex-col gap-3 py-section">
			<h1 className="text-h1 text-text-strong">Page not found</h1>
			<p>
				<TextLink href="/">Home</TextLink>
			</p>
		</Container>
	);
}
