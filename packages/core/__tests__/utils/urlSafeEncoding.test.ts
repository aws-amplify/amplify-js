// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { urlSafeDecode, urlSafeEncode } from '../../src/utils';

describe('urlSafeEncode and urlSafeDecode', () => {
	it('handles empty strings', () => {
		expect(urlSafeEncode('')).toBe('');
		expect(urlSafeDecode('')).toBe('');
	});

	it('preserves exact byte-for-byte ASCII encoding and round-trip', () => {
		let allAscii = '';
		let expectedHex = '';
		for (let code = 0; code <= 0x7f; code++) {
			allAscii += String.fromCharCode(code);
			expectedHex += code.toString(16).padStart(2, '0');
		}

		const encoded = urlSafeEncode(allAscii);
		expect(encoded).toBe(expectedHex);
		expect(urlSafeDecode(encoded)).toBe(allAscii);
	});

	it.each([
		[
			'ASCII path',
			'some/path?to-whatever',
			'736f6d652f706174683f746f2d7768617465766572',
		],
		['2-byte Latin-1', 'é', 'c3a9'],
		['2-byte Polish', 'ł', 'c582'],
		['3-byte Euro', '€', 'e282ac'],
		['3-byte CJK', '設定', 'e8a8ade5ae9a'],
		['4-byte emoji', '🚀', 'f09f9a80'],
		['4-byte astral plane', '𐐷', 'f09090b7'],
	])(
		'encodes and decodes known UTF-8 hex vectors (%s)',
		(_, input, expectedHex) => {
			const encoded = urlSafeEncode(input);
			expect(encoded).toBe(expectedHex);
			expect(urlSafeDecode(encoded)).toBe(input);
		},
	);

	it.each([
		'/pl/łódź',
		'/ja/設定',
		'€5',
		'/ru/Привет',
		'/el/Ελλάδα',
		'/ar/مرحبا',
		'/vi/Tiếng Việt',
		'/emoji/🚀🎉👨‍👩‍👧‍👦',
		JSON.stringify({ returnTo: '/pl/łódź', label: '€5 設定 🚀' }),
	])('round-trips non-ASCII OAuth customState payload: %s', payload => {
		const encoded = urlSafeEncode(payload);
		expect(encoded).toMatch(/^[0-9a-f]*$/);
		expect(encodeURIComponent(encoded)).toBe(encoded);
		expect(urlSafeDecode(encoded)).toBe(payload);
	});

	it('preserves JSON customState containing characters above U+00FF', () => {
		const original = { returnTo: '/pl/łódź', next: '/ja/設定', price: '€5' };
		const encoded = urlSafeEncode(JSON.stringify(original));
		const decoded = urlSafeDecode(encoded);
		expect(JSON.parse(decoded)).toEqual(original);
	});

	it('round-trips UTF-8 boundary code points across all 4 byte widths', () => {
		const boundaries = [
			0x0000, 0x007f, 0x0080, 0x07ff, 0x0800, 0xd7ff, 0xe000, 0xffff, 0x10000,
			0x10ffff,
		];
		const input = String.fromCodePoint(...boundaries);
		const encoded = urlSafeEncode(input);
		expect(encoded).toMatch(/^[0-9a-f]+$/);
		expect(urlSafeDecode(encoded)).toBe(input);
	});

	it('preserves leading BOM (U+FEFF) across round-trip', () => {
		const input = '\ufeff/pl/łódź';
		const encoded = urlSafeEncode(input);
		expect(encoded).toBe('efbbbf2f706c2fc582c3b364c5ba');
		expect(urlSafeDecode(encoded)).toBe(input);
	});

	it('decodes uppercase and mixed-case hex strings', () => {
		expect(urlSafeDecode('2F706C2FC582C3B364C5BA')).toBe('/pl/łódź');
		expect(urlSafeDecode('E282ac35')).toBe('€5');
	});

	it('replaces lone UTF-16 surrogates with U+FFFD when encoding', () => {
		expect(urlSafeEncode('\ud800')).toBe('efbfbd');
		expect(urlSafeEncode('\udc00')).toBe('efbfbd');
		expect(urlSafeDecode(urlSafeEncode('a\ud800b'))).toBe('a\ufffdb');
		expect(urlSafeDecode(urlSafeEncode('a\udc00b'))).toBe('a\ufffdb');
		expect(urlSafeDecode(urlSafeEncode('\ud800\ud800'))).toBe('\ufffd\ufffd');
	});

	it.each([
		['stray continuation 0x80', '80', '\ufffd'],
		['stray continuation 0xBF', 'bf', '\ufffd'],
		['overlong 2-byte 0xC0 0xAF', 'c0af', '\ufffd\ufffd'],
		['overlong 2-byte 0xC1 0xBF', 'c1bf', '\ufffd\ufffd'],
		['overlong 3-byte 0xE0 0x80 0xAF', 'e080af', '\ufffd\ufffd\ufffd'],
		['UTF-8 surrogate 0xED 0xA0 0x80', 'eda080', '\ufffd\ufffd\ufffd'],
		['UTF-8 surrogate 0xED 0xBF 0xBF', 'edbfbf', '\ufffd\ufffd\ufffd'],
		[
			'overlong 4-byte 0xF0 0x80 0x80 0xAF',
			'f08080af',
			'\ufffd\ufffd\ufffd\ufffd',
		],
		[
			'above U+10FFFF 0xF4 0x90 0x80 0x80',
			'f4908080',
			'\ufffd\ufffd\ufffd\ufffd',
		],
		['invalid lead 0xF5', 'f5', '\ufffd'],
		['invalid lead 0xFF', 'ff', '\ufffd'],
		['truncated 2-byte at EOF', 'c5', '\ufffd'],
		['truncated 2-byte before ASCII', 'c541', '\ufffdA'],
		['truncated 3-byte (1 byte) at EOF', 'e2', '\ufffd'],
		['truncated 3-byte (2 bytes) at EOF', 'e282', '\ufffd'],
		['truncated 3-byte before ASCII', 'e28241', '\ufffdA'],
		['truncated 4-byte (2 bytes) at EOF', 'f09f', '\ufffd'],
		['truncated 4-byte (3 bytes) at EOF', 'f09f9a', '\ufffd'],
		['truncated 4-byte before ASCII', 'f09f9a41', '\ufffdA'],
		['odd trailing hex digit after ASCII', '616', 'a'],
		['odd trailing hex digit after incomplete UTF-8', 'c58', '\ufffd'],
		['non-hex characters', 'zz61gg62', '\ufffda\ufffdb'],
	])(
		'gracefully replaces malformed input (%s) without throwing',
		(_, input, expected) => {
			expect(urlSafeDecode(input)).toBe(expected);
		},
	);
});
