"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icon";

const LABELS = { idle: "Copy", copied: "Copied", failed: "Couldn't copy" };

/** Copies the text of the element with this id. Hidden without JavaScript. */
export function CopyButton({ targetId }: { targetId: string }) {
	const [state, setState] = useState<keyof typeof LABELS>("idle");

	useEffect(() => {
		if (state === "idle") return;
		const timer = setTimeout(() => setState("idle"), 2000);
		return () => clearTimeout(timer);
	}, [state]);

	async function copy() {
		try {
			const text = document.getElementById(targetId)?.textContent ?? "";
			await navigator.clipboard.writeText(text);
			setState("copied");
		} catch {
			setState("failed");
		}
	}

	return (
		<>
			<button
				type="button"
				onClick={copy}
				className="flex min-h-target cursor-pointer items-center gap-2 text-accent-text transition-colors hover:text-accent-text-hover noscript:hidden"
			>
				<Icon>
					<path d="M8 8h11.5v11.5H8z M16 8V4.5H4.5V16H8" />
				</Icon>
				{LABELS[state]}
			</button>
			<span role="status" className="sr-only">
				{state === "idle" ? "" : LABELS[state]}
			</span>
		</>
	);
}
