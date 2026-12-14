import { Icon } from "@/components/icon";
import { IconButton } from "@/components/icon-button";
import { NavLink } from "@/components/nav-link";
import { HEADER_PAGES } from "@/lib/site";

const MENU_ID = "phone-menu";

/**
 * A native popover: the browser opens and closes it, handles Escape and taps
 * outside, returns focus and announces the state. It works without JavaScript.
 */
export function PhoneMenu() {
	return (
		<div className="group/menu md:hidden">
			<IconButton popoverTarget={MENU_ID}>
				<span className="sr-only">Menu</span>
				<Icon name="menu" className="size-icon group-has-open/menu:hidden" />
				<Icon
					name="close"
					className="hidden size-icon group-has-open/menu:block"
				/>
			</IconButton>
			{/* top + margin = the header's height (44 px button, 12 px twice). */}
			<nav
				id={MENU_ID}
				popover="auto"
				aria-label="Main"
				className="absolute inset-x-0 top-target bottom-auto mt-6 w-full border-y border-border bg-surface text-text opacity-0 transition-opacity open:opacity-100 starting:open:opacity-0"
			>
				<ul className="divide-y divide-border">
					{HEADER_PAGES.map((page) => (
						<li key={page.href}>
							<NavLink
								{...page}
								className="flex min-h-12 items-center px-gutter -outline-offset-4"
							/>
						</li>
					))}
				</ul>
			</nav>
		</div>
	);
}
