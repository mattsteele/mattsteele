import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ContactBand } from "@/components/contact-band";
import { GoogleAnalytics } from "@/components/google-analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { IS_LIVE } from "@/lib/live";
import { SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	// For the 404. Every other page uses pageMetadata().
	title: { default: "Matt Steele", template: "%s | Matt Steele" },
	icons: {
		icon: [
			{ url: "/favicon.ico", type: "image/x-icon" },
			{ url: "/favicon/icon.svg", type: "image/svg+xml" },
			{ url: "/favicon/favicon-16x16.png", type: "image/png", sizes: "16x16" },
			{ url: "/favicon/favicon-32x32.png", type: "image/png", sizes: "32x32" },
		],
		apple: { url: "/favicon/apple-touch-icon.png", sizes: "180x180" },
	},
	manifest: "/favicon/site.webmanifest",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="en"
			className={`${GeistSans.variable} ${GeistMono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<SkipLink />
				<SiteHeader />
				<main id="main">{children}</main>
				<ContactBand />
				<SiteFooter />
				{IS_LIVE && <GoogleAnalytics />}
			</body>
		</html>
	);
}
