"use client";

import Script from "next/script";
import { useEffect } from "react";

const ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
	interface Window {
		dataLayer?: unknown[];
	}
}

/**
 * Google Analytics 4, loaded after everything else. GA4's own "browser history"
 * setting counts moves between pages. The root layout adds this on the live
 * site only.
 */
export function GoogleAnalytics() {
	useEffect(() => {
		if (!ID) return;
		window.dataLayer ??= [];
		// Google's script only reads `arguments` objects and skips plain arrays.
		function gtag(...commands: [string, unknown]) {
			void commands;
			// eslint-disable-next-line prefer-rest-params
			window.dataLayer?.push(arguments);
		}
		gtag("js", new Date());
		gtag("config", ID);
	}, []);

	if (!ID) return null;

	return (
		<Script
			src={`https://www.googletagmanager.com/gtag/js?id=${ID}`}
			strategy="lazyOnload"
		/>
	);
}
