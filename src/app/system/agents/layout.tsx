import { AgentsIntro } from "@/components/agents/agents-intro";
import { Loop } from "@/components/agents/loop";
import { NorthStar } from "@/components/agents/north-star";

/** Stays in place while the file in the middle changes. */
export default function AgentsLayout({
	children,
}: LayoutProps<"/system/agents">) {
	return (
		<>
			<AgentsIntro />
			{children}
			<NorthStar />
			<Loop />
		</>
	);
}
