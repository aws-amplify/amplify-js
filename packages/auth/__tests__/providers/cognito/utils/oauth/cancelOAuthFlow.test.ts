// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { listenForOAuthFlowCancellation } from '../../../../../src/providers/cognito/utils/oauth/cancelOAuthFlow';
import { handleFailure } from '../../../../../src/providers/cognito/utils/oauth/handleFailure';
import { OAuthStore } from '../../../../../src/providers/cognito/utils/types';

jest.mock('../../../../../src/providers/cognito/utils/oauth/handleFailure');

const mockHandleFailure = handleFailure as jest.Mock;

const flushPromises = async () => {
	await new Promise(resolve => {
		process.nextTick(resolve);
	});
};

const dispatchPageShow = (persisted: boolean) => {
	const event = new Event('pageshow') as PageTransitionEvent;
	Object.defineProperty(event, 'persisted', { value: persisted });
	window.dispatchEvent(event);
};

const expectCancellationError = () => {
	expect(mockHandleFailure).toHaveBeenCalledTimes(1);
	expect(mockHandleFailure.mock.calls[0][0].message).toBe(
		'User cancelled OAuth flow.',
	);
};

describe('listenForOAuthFlowCancellation', () => {
	let store: OAuthStore;

	beforeEach(() => {
		jest.useFakeTimers({ doNotFake: ['nextTick'] });
		mockHandleFailure.mockResolvedValue(undefined);
		window.history.replaceState({}, '', '/');
		store = {
			loadOAuthInFlight: jest.fn().mockResolvedValue(true),
		} as unknown as OAuthStore;
	});

	afterEach(() => {
		// settle listeners registered by negative test cases
		dispatchPageShow(false);
		window.history.replaceState({}, '', '/');
		jest.useRealTimers();
		jest.clearAllMocks();
	});

	it('cancels an inflight flow when a native sheet dismissal returns focus without navigation', async () => {
		listenForOAuthFlowCancellation(store);

		window.dispatchEvent(new Event('blur'));
		window.dispatchEvent(new Event('focus'));
		jest.advanceTimersByTime(499);
		await flushPromises();

		expect(mockHandleFailure).not.toHaveBeenCalled();

		jest.advanceTimersByTime(1);
		await flushPromises();

		expectCancellationError();
		expect(jest.getTimerCount()).toBe(0);
	});

	it('does not infer cancellation when focus returns without a preceding blur', async () => {
		listenForOAuthFlowCancellation(store);

		window.dispatchEvent(new Event('focus'));
		jest.advanceTimersByTime(5000);
		await flushPromises();

		expect(mockHandleFailure).not.toHaveBeenCalled();
		expect(store.loadOAuthInFlight).not.toHaveBeenCalled();
	});

	it('does not cancel at the short check when navigation starts unloading', async () => {
		listenForOAuthFlowCancellation(store);

		window.dispatchEvent(new Event('blur'));
		window.dispatchEvent(new Event('focus'));
		window.dispatchEvent(new Event('beforeunload'));
		jest.advanceTimersByTime(500);
		await flushPromises();

		expect(mockHandleFailure).not.toHaveBeenCalled();
	});

	it('cancels when the page is still present after an attempted navigation', async () => {
		listenForOAuthFlowCancellation(store);

		window.dispatchEvent(new Event('blur'));
		window.dispatchEvent(new Event('focus'));
		window.dispatchEvent(new Event('beforeunload'));
		jest.advanceTimersByTime(5000);
		await flushPromises();

		expectCancellationError();
	});

	it.each([
		['code', '/?code=authorization-code&state=oauth-state'],
		['error', '/?error=access_denied&state=oauth-state'],
		['implicit access token', '/#access_token=token&state=oauth-state'],
		['implicit id token', '/#id_token=token&state=oauth-state'],
	])(
		'does not cancel while a legitimate OAuth response is present (%s)',
		async (_, url) => {
			window.history.replaceState({}, '', url);
			listenForOAuthFlowCancellation(store);

			window.dispatchEvent(new Event('blur'));
			window.dispatchEvent(new Event('focus'));
			jest.advanceTimersByTime(5000);
			await flushPromises();

			expect(mockHandleFailure).not.toHaveBeenCalled();
			expect(store.loadOAuthInFlight).not.toHaveBeenCalled();
		},
	);

	it('does not cancel when no OAuth flow is inflight', async () => {
		(store.loadOAuthInFlight as jest.Mock).mockResolvedValue(false);
		listenForOAuthFlowCancellation(store);

		window.dispatchEvent(new Event('blur'));
		window.dispatchEvent(new Event('focus'));
		jest.advanceTimersByTime(500);
		await flushPromises();

		expect(store.loadOAuthInFlight).toHaveBeenCalledTimes(1);
		expect(mockHandleFailure).not.toHaveBeenCalled();
	});

	it('cancels an inflight flow restored from the bfcache', async () => {
		listenForOAuthFlowCancellation(store);

		dispatchPageShow(true);
		await flushPromises();

		expectCancellationError();
	});

	it('does not cancel for a pageshow that is not a bfcache restore', async () => {
		listenForOAuthFlowCancellation(store);

		dispatchPageShow(false);
		await flushPromises();

		expect(mockHandleFailure).not.toHaveBeenCalled();
		expect(store.loadOAuthInFlight).not.toHaveBeenCalled();
	});

	it('cancels only once when focus and pageshow signals race', async () => {
		listenForOAuthFlowCancellation(store);

		window.dispatchEvent(new Event('blur'));
		window.dispatchEvent(new Event('focus'));
		dispatchPageShow(true);
		jest.advanceTimersByTime(5000);
		dispatchPageShow(true);
		window.dispatchEvent(new Event('focus'));
		await flushPromises();

		expectCancellationError();
	});
});
