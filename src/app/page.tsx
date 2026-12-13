import { Container } from "@/components/container";

export default function Home() {
	return (
		<Container className="flex flex-col gap-3 py-section">
			<h1 className="font-mono text-display text-text-strong uppercase word-spacing-display">
				Matt Steele
			</h1>
			<p className="text-lead text-text-secondary">Senior Software Engineer</p>
		</Container>
	);
}
