"use client";

import { Icon } from "@/components/icon";
import { ICON_NAMES, toSvg } from "@/lib/icons";
import { useCopy } from "@/lib/use-copy";

/**
 * Each tile copies its SVG. Without JavaScript the button is hidden, but the
 * icon and its name inside it stay visible.
 */
export function IconTiles() {
	const { copied, copy } = useCopy();
	const copiedName = ICON_NAMES.find((name) => toSvg(name) === copied?.text);

	return (
		<>
			<ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
				{ICON_NAMES.map((name) => (
					<li
						key={name}
						className="rounded-lg border border-border bg-surface transition-colors hover:border-accent-text"
					>
						<button
							type="button"
							aria-label={`Copy the ${name} icon as SVG`}
							onClick={() => copy(toSvg(name))}
							className="w-full cursor-pointer rounded-lg px-3 pt-6 pb-4 text-text noscript:invisible"
						>
							<span className="flex flex-col items-center gap-4 noscript:visible">
								<Icon name={name} className="size-12" />
								<span className="font-mono text-caption text-text-muted">
									{name === copiedName ? copied?.message : name}
								</span>
							</span>
						</button>
					</li>
				))}
			</ul>
			<p role="status" className="sr-only">
				{copied && `${copied.message}: ${copiedName}`}
			</p>
		</>
	);
}
