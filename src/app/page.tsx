import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
	return (
		<main
			id="main"
			className="mx-auto flex max-w-page flex-col gap-3 px-gutter py-section"
		>
			<h1 className="font-mono text-display text-text-strong uppercase word-spacing-display">
				Matt Steele
			</h1>
			<p className="text-lead text-text-secondary">Senior Software Engineer</p>
			{/* Moves to the header when it is built. */}
			<ThemeToggle />
		</main>
	);
}
