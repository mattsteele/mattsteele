import { EMAIL, LINKEDIN_URL } from "@/lib/site";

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
	{ href: "https://mattsteele.dev", label: "mattsteele.dev" },
	{ href: LINKEDIN_URL, label: "linkedin.com/in/mattwsteele" },
];

export const SUMMARY = [
	"I am a Software Engineer specializing in design systems, developer tools, and scalable web applications with Amazon Web Services (AWS). I optimize developer experience (DX) through modern frameworks, automation, and AI-powered tooling.",
	"I deliver accessible, high-performance JavaScript solutions using Angular, React, and Vue with expertise in documentation, collaboration, and best practices for modern web development, including integrating LLMs to accelerate engineering workflows.",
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
			"Help build and grow a company-wide design system with the team, to ensure consistent, accessible user interfaces across multiple products.",
			"Develop and maintain reusable component libraries using Angular and React, improving developer efficiency and code quality.",
			"Create comprehensive documentation and onboarding materials to support engineering teams and drive adoption of best practices.",
			"Collaborate with product, design, and engineering teams to deliver solutions aligned with business goals and accessibility standards.",
			"Implement tools, automation, and AI-powered solutions using LLMs to streamline workflows and enhance developer experience (DX).",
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
		title: "Front-End Developer",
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
	"Developer Experience (DX)",
	"Amazon Web Services (AWS)",
	"JavaScript, TypeScript",
	"Angular, React, Vue",
	"Accessibility",
	"Component Libraries",
	"Documentation",
	"Cross-functional Collaboration",
	"Performance Optimization",
	"eCommerce Platforms",
	"Content Management Systems (CMS)",
];

export const EDUCATION = {
	degree: "Bachelor of Fine Arts",
	school: "Academy of Art University",
	location: "San Francisco, CA",
};
