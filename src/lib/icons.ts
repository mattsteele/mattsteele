/**
 * Every icon on the site, as one path each. The rules are on /system/icons and
 * checked by tests/icons.spec.ts: a 24 px grid, 2 px of padding, points on
 * whole and half pixels, a 1.5 px round stroke and no fills.
 */
export const ICONS = {
	terminal: "M3.5 5.5h17v13h-17z M7 10l3 2-3 2 M12.5 15h4",
	sun: "M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0 M12 3v2 M12 19v2 M3 12h2 M19 12h2 M5.5 5.5l1.5 1.5 M17 17l1.5 1.5 M5.5 18.5l1.5-1.5 M17 7l1.5-1.5",
	moon: "M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z",
	menu: "M4 7h16 M4 12h16 M4 17h16",
	close: "M6 6l12 12 M18 6L6 18",
	"arrow-right": "M4 12h15 M13 6l6 6-6 6",
	external: "M14 4h6v6 M20 4l-9 9 M18 14v5.5H4.5V6H10",
	"chevron-down": "M6 9l6 6 6-6",
	search: "M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0 M15.5 15.5L20 20",
	copy: "M8 8h11.5v11.5H8z M16 8V4.5H4.5V16H8",
	check: "M5 12.5l4.5 4.5L19 7.5",
	link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1 M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
	rss: "M5 4.5a14.5 14.5 0 0 1 14.5 14.5 M5 10.5a8.5 8.5 0 0 1 8.5 8.5 M5 18.5a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0 M5.5 18.5h0",
	mail: "M3.5 6h17v12h-17z M3.5 7l8.5 6 8.5-6",
	download: "M12 4v11 M7 10.5l5 5 5-5 M4.5 19.5h15",
	file: "M6 3.5h8l4 4v13H6z M14 3.5v4h4",
	tag: "M3.5 11.5v-8h8l9 9-8 8z M7 7.5a.5.5 0 1 0 1 0a.5.5 0 1 0-1 0 M7.5 7.5h0",
	calendar: "M4 6h16v14H4z M4 10h16 M8 3.5v4 M16 3.5v4",
	layers:
		"M12 4l8.5 4.5L12 13 3.5 8.5z M3.5 12.5L12 17l8.5-4.5 M3.5 16.5L12 21l8.5-4.5",
	docs: "M4 5.5c3-1 5.5-1 8 1 2.5-2 5-2 8-1v13c-3-1-5.5-1-8 1-2.5-2-5-2-8-1z M12 6.5v13",
	agent:
		"M10 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M17 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M11 7l-5 9 M13 7l5 9 M7 18h10",
	components: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
	code: "M8.5 7L3.5 12l5 5 M15.5 7l5 5-5 5 M13.5 5l-3 14",
	person: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4.5 20a7.5 7.5 0 0 1 15 0",
} as const;

export type IconName = keyof typeof ICONS;

export const ICON_NAMES = Object.keys(ICONS) as IconName[];

/** One icon as a standalone SVG file. */
export function toSvg(name: IconName) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path vector-effect="non-scaling-stroke" d="${ICONS[name]}"/></svg>\n`;
}
