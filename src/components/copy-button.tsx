"use client";

import { Icon } from "@/components/icon";
import { useCopy } from "@/lib/use-copy";

/** Copies the text of the element with this id. Hidden without JavaScript. */
export function CopyButton({ targetId }: { targetId: string }) {
	const { copied, copy } = useCopy();

	return (
		<>
			<button
				type="button"
				onClick={() =>
					copy(document.getElementById(targetId)?.textContent ?? "")
				}
				className="flex min-h-target cursor-pointer items-center gap-2 text-accent-text transition-colors hover:text-accent-text-hover noscript:hidden"
			>
				<Icon name="copy" />
				{copied?.message ?? "Copy"}
			</button>
			<span role="status" className="sr-only">
				{copied?.message}
			</span>
		</>
	);
}
