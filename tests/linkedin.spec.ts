import { expect, test } from "@playwright/test";
import { ROLES } from "../src/lib/resume";

// Other tools can't edit a LinkedIn profile, so the text for its Experience
// section is kept in docs/linkedin.txt, made from src/lib/resume.ts.
const descriptions = ROLES.map(({ title, points }) => ({
	title,
	// One point is a sentence; more are a list.
	text: points
		.map((point) => (points.length > 1 ? `- ${point}` : point))
		.join("\n"),
}));

test("the LinkedIn text matches the résumé", () => {
	const text = [
		"LinkedIn Experience text, made from src/lib/resume.ts by `npm run resume:linkedin`.\nPaste each role's lines into its description. Don't edit this file by hand.",
		...descriptions.map(({ title, text }) => `${title}\n\n${text}`),
	].join("\n\n---\n\n");

	expect(
		`${text}\n`,
		"Run `npm run resume:linkedin`, then paste the new text into LinkedIn",
	).toMatchSnapshot("linkedin.txt");
});

test("each role fits LinkedIn's 2,000-character description", () => {
	for (const { title, text } of descriptions) {
		expect(text.length, title).toBeLessThanOrEqual(2000);
	}
});
