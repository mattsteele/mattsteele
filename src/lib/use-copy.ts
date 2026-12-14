import { useEffect, useState } from "react";

type Copied = { text: string; message: "Copied" | "Couldn't copy" };

/** Copies text, and says how it went for two seconds. */
export function useCopy() {
	const [copied, setCopied] = useState<Copied | null>(null);

	useEffect(() => {
		if (!copied) return;
		const timer = setTimeout(() => setCopied(null), 2000);
		return () => clearTimeout(timer);
	}, [copied]);

	async function copy(text: string) {
		try {
			await navigator.clipboard.writeText(text);
			setCopied({ text, message: "Copied" });
		} catch {
			setCopied({ text, message: "Couldn't copy" });
		}
	}

	return { copied, copy };
}
