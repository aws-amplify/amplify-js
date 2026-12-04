// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import {
	mockCredentialConfig,
	mockPersonalizeConfig,
} from '../../../testUtils/mockConstants';
import { MEDIA_AUTO_TRACK_EVENT_TYPE } from '../../../../src/providers/personalize/utils/constants';

type PersonalizeModule = typeof import('../../../../src/providers/personalize');

const { flushInterval } = mockPersonalizeConfig;

const MEDIA_ELEMENT_ID = 'mediaElement0';

const session = (identityId: string) => ({
	credentials: mockCredentialConfig.credentials,
	identityId,
});

// Lets the promise chains started by a record call or a flush settle without advancing the clock.
const flushPromises = async () => {
	await new Promise(process.nextTick);
	await new Promise(process.nextTick);
};

describe('Personalize: media auto-tracking', () => {
	let record: PersonalizeModule['record'];
	let resolveCredentials: jest.Mock;
	let send: jest.SpyInstance;
	let mediaElement: HTMLMediaElement;

	// The event types of every request sent so far, one array per request.
	const sentEventTypes = () =>
		send.mock.calls.map(([command]) =>
			command.input.eventList.map(
				({ eventType }: { eventType: string }) => eventType,
			),
		);

	const startMediaAutoTracking = () => {
		record({
			eventType: MEDIA_AUTO_TRACK_EVENT_TYPE,
			eventId: 'eventId0',
			properties: { domElementId: MEDIA_ELEMENT_ID },
		});
	};

	beforeEach(() => {
		// `process.nextTick` stays real: the tests below await it to settle promise chains.
		jest.useFakeTimers({ doNotFake: ['nextTick', 'queueMicrotask'] });
		resolveCredentials = jest.fn();

		// The event buffer map is module state: load a fresh copy for every test.
		jest.isolateModules(() => {
			// Everything runs for real except the two inputs an app provides: the
			// credentials of the current session and the Personalize configuration.
			jest.doMock('../../../../src/utils', () => ({
				...jest.requireActual('../../../../src/utils'),
				resolveCredentials,
			}));
			jest.doMock('../../../../src/providers/personalize/utils', () => ({
				...jest.requireActual('../../../../src/providers/personalize/utils'),
				resolveConfig: jest.fn(() => mockPersonalizeConfig),
				resolveCachedSession: jest.fn(() =>
					Promise.resolve({ sessionId: 'sessionId0', userId: 'userId0' }),
				),
				updateCachedSession: jest.fn(),
			}));

			const { setGlobalContext } = require('@aws-amplify/core/internals/utils');
			const {
				createMockAmplifyContext,
			} = require('@aws-amplify/core/internals/testing');
			setGlobalContext(createMockAmplifyContext());

			const {
				PersonalizeEventsClient,
			} = require('@aws-sdk/client-personalize-events');
			send = jest
				.spyOn(PersonalizeEventsClient.prototype, 'send')
				.mockResolvedValue({});

			({ record } = require('../../../../src/providers/personalize'));
		});

		mediaElement = document.createElement('video');
		mediaElement.id = MEDIA_ELEMENT_ID;
		// the element is only tracked once it is rendered
		Object.defineProperty(mediaElement, 'clientHeight', { value: 100 });
		document.body.appendChild(mediaElement);
	});

	afterEach(() => {
		mediaElement.remove();
		jest.useRealTimers();
	});

	it('records media events through the buffer of the session that is current when they happen', async () => {
		resolveCredentials.mockResolvedValue(session('identity1'));
		startMediaAutoTracking();
		await flushPromises();

		// the user signs in or out: the next record call switches the active session
		resolveCredentials.mockResolvedValue(session('identity2'));
		record({ eventType: 'PageView', properties: {} });
		await flushPromises();

		mediaElement.dispatchEvent(new Event('pause'));
		await flushPromises();
		jest.advanceTimersByTime(flushInterval);
		await flushPromises();

		// a single request: the media event shares the buffer of the new session
		expect(sentEventTypes()).toEqual([['PageView', 'Pause']]);
	});

	it('does not record anything before the media element plays', async () => {
		resolveCredentials.mockResolvedValue(session('identity1'));
		startMediaAutoTracking();
		await flushPromises();

		jest.advanceTimersByTime(flushInterval * 2);
		await flushPromises();

		expect(send).not.toHaveBeenCalled();
	});
});
