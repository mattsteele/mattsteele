import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/site";

const PERSON = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Matt Steele",
	url: SITE_URL,
	jobTitle: "Senior Software Engineer",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Denver",
		addressRegion: "CO",
		addressCountry: "US",
	},
	sameAs: [GITHUB_URL, LINKEDIN_URL],
};

/** Tells search engines who the site is about. */
export function StructuredData() {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }}
		/>
	);
}
