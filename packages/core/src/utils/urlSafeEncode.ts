// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

const HEX_CHARS = '0123456789abcdef';

const byteToHex = (byte: number): string =>
	HEX_CHARS[(byte >> 4) & 0x0f] + HEX_CHARS[byte & 0x0f];

export function urlSafeEncode(str: string): string {
	let hex = '';

	for (let i = 0; i < str.length; i++) {
		let codePoint = str.charCodeAt(i);

		if (codePoint >= 0xd800 && codePoint <= 0xdbff) {
			const next = i + 1 < str.length ? str.charCodeAt(i + 1) : 0;
			if (next >= 0xdc00 && next <= 0xdfff) {
				codePoint = ((codePoint - 0xd800) << 10) + (next - 0xdc00) + 0x10000;
				i++;
			} else {
				codePoint = 0xfffd;
			}
		} else if (codePoint >= 0xdc00 && codePoint <= 0xdfff) {
			codePoint = 0xfffd;
		}

		if (codePoint <= 0x7f) {
			hex += byteToHex(codePoint);
		} else if (codePoint <= 0x7ff) {
			hex +=
				byteToHex(0xc0 | (codePoint >> 6)) +
				byteToHex(0x80 | (codePoint & 0x3f));
		} else if (codePoint <= 0xffff) {
			hex +=
				byteToHex(0xe0 | (codePoint >> 12)) +
				byteToHex(0x80 | ((codePoint >> 6) & 0x3f)) +
				byteToHex(0x80 | (codePoint & 0x3f));
		} else {
			hex +=
				byteToHex(0xf0 | (codePoint >> 18)) +
				byteToHex(0x80 | ((codePoint >> 12) & 0x3f)) +
				byteToHex(0x80 | ((codePoint >> 6) & 0x3f)) +
				byteToHex(0x80 | (codePoint & 0x3f));
		}
	}

	return hex;
}
