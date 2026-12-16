import { EMAIL, LINKEDIN_URL, SITE_URL } from "@/lib/site";

/**
 * Everything on /resume. After a change, update UPDATED and run
 * `npm run build && npm run resume:pdf`.
 *
 * This is the only source file that may name the current employer. Import it
 * on /resume only. tests/resume.spec.ts checks every other page.
 */
export const EMPLOYER = "Charter Communications";

/** Year and month, such as "2026-12". */
export const UPDATED = "2026-12";

export const CONTACT = [
	{ href: `mailto:${EMAIL}`, label: EMAIL },
	{ href: SITE_URL, label: "mattsteele.dev" },
	{ href: LINKEDIN_URL, label: "linkedin.com/in/mattwsteele" },
];

export const SUMMARY = [
	"I'm a senior software engineer on an enterprise design systems team. I build the tools and workflows that help designers and developers ship consistent, accessible products, and I use AI to make that work faster without lowering the bar.",
	"10+ years in software engineering, with a background in design. I focus on accessibility, developer experience, and code that other people can contribute to safely.",
];

type Role = {
	title: string;
	company: string;
	location: string;
	start: string;
	/** Leave out for the current role. */
	end?: string;
	points?: string[];
};

export const ROLES: Role[] = [
	{
		title: "Senior Software Engineer, Design Systems",
		company: EMPLOYER,
		location: "Denver, CO",
		start: "2020-10",
		points: [
			"Rebuilt the design system's documentation application by hand, migrating it from Vue to Next.js, React and TypeScript: live component demos, code examples, search, a token browser and versioned docs.",
			"Set up the application's first automated tests, unit and end-to-end with Playwright, and build checks that fail when content or links break, so defects can't ship silently.",
			"Keep it current and fast: monthly releases, the latest Next.js, a rebuilt search pipeline, faster page loads and builds, and a move to CSS Modules.",
			"Fixed long-standing production issues (redirects, 404s, broken links and layout), working with DevOps.",
			"Modernized the workflow that lets designers publish through merge requests: templates, automated checks, previews and scripts. Publishing got faster, more designers contribute, and support questions dropped.",
			"Set up and maintain the AI steering files and skills that I and other contributors use to draft, refactor and document within the system's rules.",
			"Test for accessibility (automated checks, screen readers and audits) with the team's accessibility specialists.",
			"Handle the technical side of the monthly icon release.",
		],
	},
	{
		title: "Senior Software Engineer, Prototyping",
		company: EMPLOYER,
		location: "Denver, CO",
		start: "2017-10",
		end: "2020-10",
		points: [
			"Designed and implemented prototypes and proof-of-concept (POC) projects using Vue and Angular to validate new product ideas.",
			"Worked with cross-functional teams to gather requirements, conduct research, and deliver functional prototypes.",
			"Focused on user experience (UX) and accessibility, ensuring solutions met performance and usability standards.",
			"Optimized applications for speed and scalability across multiple devices and platforms.",
		],
	},
	{
		title: "Senior Web Developer",
		company: "Clover Partners",
		location: "Denver, CO",
		start: "2016-05",
		end: "2017-10",
		points: [
			"Developed custom client-facing web applications using JavaScript and PHP, integrated with Craft and Statamic CMS platforms.",
			"Translated client requirements and designs into functional, user-centric solutions.",
			"Delivered tailored eCommerce platforms, optimizing payment systems and improving user experience to increase engagement and conversions.",
			"Collaborated with clients and internal teams to ensure project success and satisfaction.",
		],
	},
	{
		title: "Lead Web Developer/UX Designer",
		company: "Brand Iron",
		location: "Denver, CO",
		start: "2015-01",
		end: "2016-02",
	},
	{
		title: "Software Engineer",
		company: "Q Digital Studio",
		location: "Denver, CO",
		start: "2013-06",
		end: "2014-05",
		points: [
			"Built websites with HTML, CSS and jQuery on ExpressionEngine and Statamic.",
		],
	},
];

export const SKILLS = [
	"Design Systems",
	"Next.js, React, TypeScript",
	"Angular, Vue",
	"AI Agents + Workflows",
	"Accessibility (WCAG)",
	"Developer Experience (DX)",
	"Contributor Workflows (Git, Merge Requests)",
	"Release Automation",
	"Prototyping",
	"Amazon Web Services (AWS)",
];

export const EDUCATION = {
	degree: "Bachelor of Fine Arts",
	school: "Academy of Art University",
	location: "San Francisco, CA",
};
