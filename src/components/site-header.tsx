import Link from "next/link";
import { Container } from "@/components/container";
import { Icon } from "@/components/icon";
import { NavLink } from "@/components/nav-link";
import { PhoneMenu } from "@/components/phone-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { PAGES } from "@/lib/site";

export function SiteHeader() {
	return (
		<header className="border-b border-border print:hidden">
			<Container className="flex items-center gap-2 py-3 md:gap-8 md:py-4">
				<Link
					href="/"
					className="group/logo mr-auto flex min-h-target items-center gap-2 font-mono text-label text-text md:gap-3 md:text-small"
				>
					<Icon
						name="terminal"
						className="size-6 transition-colors group-hover/logo:text-accent-text group-focus-visible/logo:text-accent-text md:size-7"
					/>
					<span>
						mattsteele.dev<span className="sr-only"> home</span>
					</span>
				</Link>
				<nav aria-label="Main" className="hidden md:block">
					<ul className="flex gap-8">
						{PAGES.map((page) => (
							<li key={page.href}>
								<NavLink {...page} />
							</li>
						))}
					</ul>
				</nav>
				<ThemeToggle />
				<PhoneMenu />
			</Container>
		</header>
	);
}
