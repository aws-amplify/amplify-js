// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { KinesisFirehoseBufferEvent } from '../../../../src/providers/kinesis-firehose/types';
import {
	mockBufferConfig,
	mockKinesisConfig,
} from '../../../testUtils/mockConstants';

type GetEventBufferModule =
	typeof import('../../../../src/providers/kinesis-firehose/utils/getEventBuffer');

const { flushInterval } = mockBufferConfig;

const session = (identityId: string, sessionToken: string) => ({
	...mockKinesisConfig,
	credentials: {
		accessKeyId: 'accessKeyId0',
		secretAccessKey: 'secretAccessKey0',
		sessionToken,
	},
	identityId,
});

const appendEvent = (
	eventBuffer: { append(event: KinesisFirehoseBufferEvent): void },
	data: number,
) => {
	eventBuffer.append({
		region: mockKinesisConfig.region,
		streamName: 'stream0',
		event: new Uint8Array([data]),
		timestamp: data,
		retryCount: 0,
	});
};

// Lets the promise chains started by a flush settle without advancing the clock.
const flushPromises = async () => {
	await new Promise(process.nextTick);
	await new Promise(process.nextTick);
};

describe('KinesisFirehose Provider Util: getEventBuffer (real EventBuffer)', () => {
	let getEventBuffer: GetEventBufferModule['getEventBuffer'];
	let send: jest.SpyInstance;

	// The first byte of every record sent so far, in order.
	const sentRecords = () =>
		send.mock.calls.flatMap(([command]) =>
			command.input.Records.map(
				(record: { Data: Uint8Array }) => record.Data[0],
			),
		);

	beforeEach(() => {
		// `process.nextTick` stays real: the tests below await it to settle promise chains.
		jest.useFakeTimers({ doNotFake: ['nextTick', 'queueMicrotask'] });

		// The event buffer map is module state: load a fresh copy for every test.
		jest.isolateModules(() => {
			const { FirehoseClient } = require('@aws-sdk/client-firehose');
			send = jest.spyOn(FirehoseClient.prototype, 'send').mockResolvedValue({});
			({ getEventBuffer } =
				require('../../../../src/providers/kinesis-firehose/utils/getEventBuffer') as GetEventBufferModule);
		});
	});

	afterEach(() => {
		jest.useRealTimers();
	});

	it('flushes and releases the buffer of the previous session when the identity changes', async () => {
		const bufferOfPreviousSession = getEventBuffer(
			session('identity1', 'sessionToken1'),
		);
		appendEvent(bufferOfPreviousSession, 1);
		expect(jest.getTimerCount()).toBe(1);

		getEventBuffer(session('identity2', 'sessionToken1'));
		await flushPromises();

		// delivered once, by the final flush of the previous session
		expect(sentRecords()).toEqual([1]);
		// only the new session's flush interval is left
		expect(jest.getTimerCount()).toBe(1);

		// the released buffer never flushes again, even if something still appends to it
		appendEvent(bufferOfPreviousSession, 2);
		jest.advanceTimersByTime(flushInterval * 2);
		await flushPromises();

		expect(sentRecords()).toEqual([1]);
	});

	it('flushes and releases the replaced buffer when the credentials of the same identity change', async () => {
		const bufferOfOldCredentials = getEventBuffer(
			session('identity1', 'sessionToken1'),
		);
		// a buffer only notices a credentials change after it has sent once
		appendEvent(bufferOfOldCredentials, 1);
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();
		appendEvent(bufferOfOldCredentials, 2);

		const bufferOfNewCredentials = getEventBuffer(
			session('identity1', 'sessionToken2'),
		);
		expect(bufferOfNewCredentials).not.toBe(bufferOfOldCredentials);
		await flushPromises();

		expect(sentRecords()).toEqual([1, 2]);
		expect(jest.getTimerCount()).toBe(1);

		appendEvent(bufferOfOldCredentials, 3);
		appendEvent(bufferOfNewCredentials, 4);
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();

		expect(sentRecords()).toEqual([1, 2, 4]);
	});

	it('keeps the new buffer on later calls once the credentials change has been handled', async () => {
		const bufferOfOldCredentials = getEventBuffer(
			session('identity1', 'sessionToken1'),
		);
		appendEvent(bufferOfOldCredentials, 5);
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();

		const bufferOfNewCredentials = getEventBuffer(
			session('identity1', 'sessionToken2'),
		);
		await flushPromises();
		// with an event waiting for the next flush, which a replacement would send ahead of time
		appendEvent(bufferOfNewCredentials, 6);

		expect(getEventBuffer(session('identity1', 'sessionToken2'))).toBe(
			bufferOfNewCredentials,
		);
		expect(jest.getTimerCount()).toBe(1);
	});
});
