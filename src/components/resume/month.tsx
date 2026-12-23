const FORMAT = new Intl.DateTimeFormat("en-US", {
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

/** A month such as "2020-10", shown as "Oct 2020". */
export function Month({ value }: { value: string }) {
	return <time dateTime={value}>{FORMAT.format(new Date(value))}</time>;
}
