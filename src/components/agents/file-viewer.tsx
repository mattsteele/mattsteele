import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { SystemHeading } from "@/components/system/system-heading";
import { SystemSection } from "@/components/system/system-section";
import { STEERING_FILES, type SteeringFile } from "@/lib/steering";

const CONTENT_ID = "file-content";

/** Each file has its own page, so this works without JavaScript. */
export function FileViewer({ file }: { file: SteeringFile }) {
	return (
		<SystemSection id="files" className="flex flex-col gap-6">
			<SystemHeading
				title="The files"
				note="AGENTS.md is the briefing; .steering/ holds the detail"
			/>
			<div className="grid rounded-lg border border-border bg-surface lg:grid-cols-3">
				<nav
					aria-label="Steering files"
					className="border-b border-border p-3 lg:border-r lg:border-b-0"
				>
					<ul className="flex flex-col gap-1 font-mono text-label">
						{STEERING_FILES.map(({ path, about, href }) => {
							const isCurrent = path === file.path;
							return (
								<li key={path}>
									<Link
										href={href}
										// Keep the reader's place when the file changes.
										scroll={false}
										aria-current={isCurrent ? "page" : undefined}
										className={`flex min-h-target flex-wrap items-center justify-between gap-x-3 rounded-md px-3 py-2 transition-colors ${isCurrent ? "bg-bg text-text-strong" : "text-text-secondary hover:text-accent-text"}`}
									>
										{path}
										{isCurrent ? (
											<span aria-hidden="true" className="text-accent-text">
												●
											</span>
										) : (
											<span className="text-text-muted">{about}</span>
										)}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
				<div className="lg:col-span-2">
					<div className="flex items-center justify-between gap-3 border-b border-border px-5 py-1 font-mono text-caption">
						<h3 className="text-text-strong">{file.path}</h3>
						<CopyButton key={file.path} targetId={CONTENT_ID} />
					</div>
					<pre
						id={CONTENT_ID}
						className="p-5 font-mono text-label wrap-anywhere whitespace-pre-wrap md:p-6"
					>
						{file.text}
					</pre>
				</div>
			</div>
		</SystemSection>
	);
}
