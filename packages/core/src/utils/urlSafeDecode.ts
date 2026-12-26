// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

const REPLACEMENT_CHAR = '\ufffd';

const parseHexNibble = (charCode: number): number => {
	if (charCode >= 0x30 && charCode <= 0x39) {
		return charCode - 0x30;
	}
	if (charCode >= 0x61 && charCode <= 0x66) {
		return charCode - 0x57;
	}
	if (charCode >= 0x41 && charCode <= 0x46) {
		return charCode - 0x37;
	}

	return -1;
};

const isContinuationByte = (byte: number): boolean =>
	byte >= 0x80 && byte <= 0xbf;

export function urlSafeDecode(hex: string): string {
	const byteCount = Math.floor(hex.length / 2);
	if (byteCount === 0) {
		return '';
	}

	const bytes = new Array<number>(byteCount);
	for (let i = 0; i < byteCount; i++) {
		const hi = parseHexNibble(hex.charCodeAt(i * 2));
		const lo = parseHexNibble(hex.charCodeAt(i * 2 + 1));
		bytes[i] = hi >= 0 && lo >= 0 ? (hi << 4) | lo : -1;
	}

	let result = '';
	let i = 0;

	while (i < bytes.length) {
		const b0 = bytes[i];

		if (b0 < 0) {
			result += REPLACEMENT_CHAR;
			i++;
			continue;
		}

		// 1-byte ASCII sequence: 0x00..0x7F
		if (b0 <= 0x7f) {
			result += String.fromCharCode(b0);
			i++;
			continue;
		}

		// 2-byte UTF-8 sequence: 0xC2..0xDF, 0x80..0xBF
		if (b0 >= 0xc2 && b0 <= 0xdf) {
			const b1 = i + 1 < bytes.length ? bytes[i + 1] : -1;
			if (isContinuationByte(b1)) {
				const codePoint = ((b0 & 0x1f) << 6) | (b1 & 0x3f);
				result += String.fromCharCode(codePoint);
				i += 2;
			} else {
				result += REPLACEMENT_CHAR;
				i++;
			}
			continue;
		}

		// 3-byte UTF-8 sequence: 0xE0..0xEF
		if (b0 >= 0xe0 && b0 <= 0xef) {
			const b1 = i + 1 < bytes.length ? bytes[i + 1] : -1;
			const isValidB1 =
				b0 === 0xe0
					? b1 >= 0xa0 && b1 <= 0xbf
					: b0 === 0xed
						? b1 >= 0x80 && b1 <= 0x9f
						: isContinuationByte(b1);

			if (!isValidB1) {
				result += REPLACEMENT_CHAR;
				i++;
				continue;
			}

			const b2 = i + 2 < bytes.length ? bytes[i + 2] : -1;
			if (!isContinuationByte(b2)) {
				result += REPLACEMENT_CHAR;
				i += 2;
				continue;
			}

			const codePoint = ((b0 & 0x0f) << 12) | ((b1 & 0x3f) << 6) | (b2 & 0x3f);
			result += String.fromCharCode(codePoint);
			i += 3;
			continue;
		}

		// 4-byte UTF-8 sequence: 0xF0..0xF4
		if (b0 >= 0xf0 && b0 <= 0xf4) {
			const b1 = i + 1 < bytes.length ? bytes[i + 1] : -1;
			const isValidB1 =
				b0 === 0xf0
					? b1 >= 0x90 && b1 <= 0xbf
					: b0 === 0xf4
						? b1 >= 0x80 && b1 <= 0x8f
						: isContinuationByte(b1);

			if (!isValidB1) {
				result += REPLACEMENT_CHAR;
				i++;
				continue;
			}

			const b2 = i + 2 < bytes.length ? bytes[i + 2] : -1;
			if (!isContinuationByte(b2)) {
				result += REPLACEMENT_CHAR;
				i += 2;
				continue;
			}

			const b3 = i + 3 < bytes.length ? bytes[i + 3] : -1;
			if (!isContinuationByte(b3)) {
				result += REPLACEMENT_CHAR;
				i += 3;
				continue;
			}

			const codePoint =
				((b0 & 0x07) << 18) |
				((b1 & 0x3f) << 12) |
				((b2 & 0x3f) << 6) |
				(b3 & 0x3f);
			result += String.fromCodePoint(codePoint);
			i += 4;
			continue;
		}

		// Invalid lead byte (0x80..0xC1, 0xF5..0xFF)
		result += REPLACEMENT_CHAR;
		i++;
	}

	return result;
}
