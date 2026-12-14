import { AgentsIntro } from "@/components/agents/agents-intro";

/** Stays in place while the file in the middle changes. */
export default function AgentsLayout({
	children,
}: LayoutProps<"/system/agents">) {
	return (
		<>
			<AgentsIntro />
			{children}
		</>
	);
}
