// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { PersonalizeBufferEvent } from '../../../../src/providers/personalize/types';
import { mockPersonalizeConfig } from '../../../testUtils/mockConstants';

type GetEventBufferModule =
	typeof import('../../../../src/providers/personalize/utils/getEventBuffer');

const { flushInterval } = mockPersonalizeConfig;

const session = (identityId: string, sessionToken: string) => ({
	...mockPersonalizeConfig,
	credentials: {
		accessKeyId: 'accessKeyId0',
		secretAccessKey: 'secretAccessKey0',
		sessionToken,
	},
	identityId,
});

const appendEvent = (
	eventBuffer: { append(event: PersonalizeBufferEvent): void },
	eventType: string,
) => {
	eventBuffer.append({
		trackingId: mockPersonalizeConfig.trackingId,
		sessionId: 'sessionId0',
		event: {
			eventType,
			properties: {},
		},
		timestamp: 0,
	});
};

// Lets the promise chains started by a flush settle without advancing the clock.
const flushPromises = async () => {
	await new Promise(process.nextTick);
	await new Promise(process.nextTick);
};

describe('Personalize Provider Util: getEventBuffer (real EventBuffer)', () => {
	let getEventBuffer: GetEventBufferModule['getEventBuffer'];
	let send: jest.SpyInstance;

	// The event type of every event sent so far, in order.
	const sentEventTypes = () =>
		send.mock.calls.flatMap(([command]) =>
			command.input.eventList.map(
				({ eventType }: { eventType: string }) => eventType,
			),
		);

	beforeEach(() => {
		// `process.nextTick` stays real: the tests below await it to settle promise chains.
		jest.useFakeTimers({ doNotFake: ['nextTick', 'queueMicrotask'] });

		// The event buffer map is module state: load a fresh copy for every test.
		jest.isolateModules(() => {
			const {
				PersonalizeEventsClient,
			} = require('@aws-sdk/client-personalize-events');
			send = jest
				.spyOn(PersonalizeEventsClient.prototype, 'send')
				.mockResolvedValue({});
			({ getEventBuffer } =
				require('../../../../src/providers/personalize/utils/getEventBuffer') as GetEventBufferModule);
		});
	});

	afterEach(() => {
		jest.useRealTimers();
	});

	it('flushes and releases the buffer of the previous session when the identity changes', async () => {
		const bufferOfPreviousSession = getEventBuffer(
			session('identity1', 'sessionToken1'),
		);
		appendEvent(bufferOfPreviousSession, 'event1');
		expect(jest.getTimerCount()).toBe(1);

		getEventBuffer(session('identity2', 'sessionToken1'));
		await flushPromises();

		// delivered once, by the final flush of the previous session
		expect(sentEventTypes()).toEqual(['event1']);
		// only the new session's flush interval is left
		expect(jest.getTimerCount()).toBe(1);

		// the released buffer never flushes again, even if something still appends to it
		appendEvent(bufferOfPreviousSession, 'event2');
		jest.advanceTimersByTime(flushInterval * 2);
		await flushPromises();

		expect(sentEventTypes()).toEqual(['event1']);
	});

	it('flushes and releases the replaced buffer when the credentials of the same identity change', async () => {
		const bufferOfOldCredentials = getEventBuffer(
			session('identity1', 'sessionToken1'),
		);
		// a buffer only notices a credentials change after it has sent once
		appendEvent(bufferOfOldCredentials, 'event1');
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();
		appendEvent(bufferOfOldCredentials, 'event2');

		const bufferOfNewCredentials = getEventBuffer(
			session('identity1', 'sessionToken2'),
		);
		expect(bufferOfNewCredentials).not.toBe(bufferOfOldCredentials);
		await flushPromises();

		expect(sentEventTypes()).toEqual(['event1', 'event2']);
		expect(jest.getTimerCount()).toBe(1);

		appendEvent(bufferOfOldCredentials, 'event3');
		appendEvent(bufferOfNewCredentials, 'event4');
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();

		expect(sentEventTypes()).toEqual(['event1', 'event2', 'event4']);
	});

	it('keeps the new buffer on later calls once the credentials change has been handled', async () => {
		const bufferOfOldCredentials = getEventBuffer(
			session('identity1', 'sessionToken1'),
		);
		appendEvent(bufferOfOldCredentials, 'event5');
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();

		const bufferOfNewCredentials = getEventBuffer(
			session('identity1', 'sessionToken2'),
		);
		await flushPromises();
		// with an event waiting for the next flush, which a replacement would send ahead of time
		appendEvent(bufferOfNewCredentials, 'event6');

		expect(getEventBuffer(session('identity1', 'sessionToken2'))).toBe(
			bufferOfNewCredentials,
		);
		expect(jest.getTimerCount()).toBe(1);
	});
});
