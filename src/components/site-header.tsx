import Link from "next/link";
import { Container } from "@/components/container";
import { Icon } from "@/components/icon";
import { NavLink } from "@/components/nav-link";
import { PhoneMenu } from "@/components/phone-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { HEADER_PAGES } from "@/lib/site";

export function SiteHeader() {
	return (
		<header className="border-b border-border">
			<Container className="flex items-center gap-2 py-3 md:gap-8 md:py-4">
				<Link
					href="/"
					className="mr-auto flex min-h-target items-center gap-2 font-mono text-label text-text md:gap-3 md:text-small"
				>
					<Icon className="size-6 md:size-7">
						<rect x="2.5" y="3.5" width="19" height="17" rx="2" />
						<path d="M7 9l3 3-3 3M12 15h5" />
					</Icon>
					<span>
						mattsteele.dev<span className="sr-only"> home</span>
					</span>
				</Link>
				<nav aria-label="Main" className="hidden md:block">
					<ul className="flex gap-8">
						{HEADER_PAGES.map((page) => (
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
