import { LinkCard } from "@/components/link-card";
import { SplitSection } from "@/components/split-section";

export function InPublic() {
	return (
		<SplitSection id="in-public" title="The same method, in public">
			<ul className="grid gap-grid md:grid-cols-2">
				<LinkCard
					href="/system/agents/"
					label="/system/agents"
					title="Steering files"
				>
					The AGENTS.md and conventions behind this site.
				</LinkCard>
				<LinkCard href="/system/" label="/system" title="The system">
					Tokens, type, spacing, components and the site’s history.
				</LinkCard>
			</ul>
		</SplitSection>
	);
}
