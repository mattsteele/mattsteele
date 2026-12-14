import { crc32 } from "node:zlib";

/** 1 January 1980, the earliest date a zip can hold, so builds never differ. */
const DATE = 0x21;
const UTF8_NAMES = 0x800;

/**
 * A zip of small text files, stored without compression.
 * Format: https://pkware.cachefly.net/webdocs/casestudies/APPNOTE.TXT
 */
export function createZip(files: { name: string; text: string }[]) {
	const entries: Buffer[] = [];
	const directory: Buffer[] = [];
	let offset = 0;

	for (const file of files) {
		const name = Buffer.from(file.name);
		const data = Buffer.from(file.text);

		// The fields that both headers share.
		const shared = Buffer.alloc(26);
		shared.writeUInt16LE(20, 0); // version needed
		shared.writeUInt16LE(UTF8_NAMES, 2);
		shared.writeUInt16LE(DATE, 8);
		shared.writeUInt32LE(crc32(data), 10);
		shared.writeUInt32LE(data.length, 14); // compressed size
		shared.writeUInt32LE(data.length, 18); // real size
		shared.writeUInt16LE(name.length, 22);

		const entry = Buffer.concat([
			Buffer.from("PK\x03\x04"),
			shared,
			name,
			data,
		]);

		const rest = Buffer.alloc(14);
		rest.writeUInt32LE(offset, 10);
		directory.push(
			Buffer.concat([
				Buffer.from("PK\x01\x02"),
				Buffer.from([20, 0]), // version made by
				shared,
				rest,
				name,
			]),
		);

		entries.push(entry);
		offset += entry.length;
	}

	const end = Buffer.alloc(18);
	end.writeUInt16LE(files.length, 4);
	end.writeUInt16LE(files.length, 6);
	end.writeUInt32LE(Buffer.concat(directory).length, 8);
	end.writeUInt32LE(offset, 12);

	return Buffer.concat([
		...entries,
		...directory,
		Buffer.from("PK\x05\x06"),
		end,
	]);
}
