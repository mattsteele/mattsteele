export const EMAIL = "mattsteele@outlook.com";
export const GITHUB_URL = "https://github.com/mattsteele";
export const LINKEDIN_URL = "https://www.linkedin.com/in/mattwsteele";

/** The pages in the footer ladder. The header adds the résumé. */
export const PAGES = [
	{ href: "/work/", label: "Work" },
	{ href: "/about/", label: "About" },
	{ href: "/notes/", label: "Notes" },
	{ href: "/system/", label: "System" },
] as const;

export const HEADER_PAGES = [
	...PAGES,
	{ href: "/resume/", label: "Résumé" },
] as const;
