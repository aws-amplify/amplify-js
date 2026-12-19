// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { handleFailure } from '../../../../../src/providers/cognito/utils/oauth/handleFailure';
import { oAuthStore } from '../../../../../src/providers/cognito/utils/oauth/oAuthStore';
import {
	abandonOAuthFlowInitiatedInThisContext,
	clearOAuthFlowInitiatedInThisContext,
	getOAuthStateInitiatedInThisContext,
	markOAuthFlowInitiatedInThisContext,
} from '../../../../../src/providers/cognito/utils/oauth/oauthFlowOwnership';

jest.mock('../../../../../src/providers/cognito/utils/oauth/handleFailure');
jest.mock(
	'../../../../../src/providers/cognito/utils/oauth/oAuthStore',
	() => ({
		oAuthStore: {
			loadOAuthInFlight: jest.fn(),
			loadOAuthState: jest.fn(),
		},
	}),
);

const mockHandleFailure = handleFailure as jest.Mock;
const mockLoadOAuthInFlight = oAuthStore.loadOAuthInFlight as jest.Mock;
const mockLoadOAuthState = oAuthStore.loadOAuthState as jest.Mock;

const clientId = 'test-client-id';
const ownedState = 'owned-state';

describe('oauthFlowOwnership', () => {
	beforeEach(() => {
		clearOAuthFlowInitiatedInThisContext();
		mockHandleFailure.mockResolvedValue(undefined);
		mockLoadOAuthInFlight.mockResolvedValue(true);
		mockLoadOAuthState.mockResolvedValue(ownedState);
	});

	afterEach(() => {
		jest.clearAllMocks();
		clearOAuthFlowInitiatedInThisContext();
	});

	it('abandons an inflight OAuth flow owned by this context', async () => {
		markOAuthFlowInitiatedInThisContext(clientId, ownedState);

		await abandonOAuthFlowInitiatedInThisContext(clientId);

		expect(mockHandleFailure).toHaveBeenCalledTimes(1);
		expect(mockHandleFailure.mock.calls[0][0].message).toBe(
			'User cancelled OAuth flow.',
		);
		expect(getOAuthStateInitiatedInThisContext(clientId)).toBeUndefined();
	});

	it('does not abandon a flow owned by another context', async () => {
		markOAuthFlowInitiatedInThisContext(clientId, ownedState);
		mockLoadOAuthState.mockResolvedValue('other-context-state');

		await abandonOAuthFlowInitiatedInThisContext(clientId);

		expect(mockHandleFailure).not.toHaveBeenCalled();
		expect(getOAuthStateInitiatedInThisContext(clientId)).toBe(ownedState);
	});

	it('does not abandon a flow that is no longer inflight', async () => {
		markOAuthFlowInitiatedInThisContext(clientId, ownedState);
		mockLoadOAuthInFlight.mockResolvedValue(false);

		await abandonOAuthFlowInitiatedInThisContext(clientId);

		expect(mockHandleFailure).not.toHaveBeenCalled();
	});

	it('does nothing without an owned flow or client id', async () => {
		await abandonOAuthFlowInitiatedInThisContext(clientId);
		await abandonOAuthFlowInitiatedInThisContext();

		expect(mockLoadOAuthInFlight).not.toHaveBeenCalled();
		expect(mockLoadOAuthState).not.toHaveBeenCalled();
		expect(mockHandleFailure).not.toHaveBeenCalled();
	});
});
