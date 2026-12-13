import { Container } from "@/components/container";

/** Stands in for a page that isn't built yet. Delete it before launch. */
export function BarePage({ title }: { title: string }) {
	return (
		<Container className="py-section">
			<h1 className="text-h1 text-text-strong">{title}</h1>
		</Container>
	);
}
