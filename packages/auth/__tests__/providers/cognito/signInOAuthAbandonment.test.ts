// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { Hub } from '@aws-amplify/core';
import { createMockAmplifyContext } from '@aws-amplify/core/internals/testing';

import { signIn } from '../../../src/providers/cognito/apis/signIn';
import { signInWithSRP } from '../../../src/providers/cognito/apis/signInWithSRP';
import { assertUserNotAuthenticated } from '../../../src/providers/cognito/utils/signInHelpers';
import { oAuthStore } from '../../../src/providers/cognito/utils/oauth/oAuthStore';
import {
	clearOAuthFlowInitiatedInThisContext,
	markOAuthFlowInitiatedInThisContext,
} from '../../../src/providers/cognito/utils/oauth/oauthFlowOwnership';

jest.mock('../../../src/providers/cognito/apis/signInWithCustomAuth');
jest.mock('../../../src/providers/cognito/apis/signInWithCustomSRPAuth');
jest.mock('../../../src/providers/cognito/apis/signInWithSRP');
jest.mock('../../../src/providers/cognito/apis/signInWithUserPassword');
jest.mock('../../../src/providers/cognito/apis/signInWithUserAuth');
jest.mock('../../../src/providers/cognito/utils/signInHelpers');

const mockAssertUserNotAuthenticated = assertUserNotAuthenticated as jest.Mock;
const mockSignInWithSRP = signInWithSRP as jest.Mock;

const userPoolClientId = 'test-client-id';
const ownedState = 'owned-state';
const cognitoConfig = {
	userPoolClientId,
	userPoolId: 'us-east-1_test-id',
};
const mockCtx = createMockAmplifyContext({
	Auth: {
		Cognito: cognitoConfig,
	},
});

const storeOwnedInflightFlow = async (storedState = ownedState) => {
	await oAuthStore.storeOAuthState(storedState);
	await oAuthStore.storePKCE('test-pkce');
	await oAuthStore.storeOAuthInFlight(true);
	markOAuthFlowInitiatedInThisContext(userPoolClientId, ownedState);
};

const expectStoredOAuthFlow = async (inflight: boolean, state: string) => {
	expect(await oAuthStore.loadOAuthInFlight()).toBe(inflight);
	expect(await oAuthStore.loadOAuthState()).toBe(inflight ? state : null);
	expect(await oAuthStore.loadPKCE()).toBe(inflight ? 'test-pkce' : null);
};

const listenForRedirectFailure = () => {
	const errors: Error[] = [];
	const stop = Hub.listen('auth', ({ payload }) => {
		const { event, data } = payload as {
			event: string;
			data?: { error?: Error };
		};
		if (event === 'signInWithRedirect_failure' && data?.error) {
			errors.push(data.error);
		}
	});

	return { errors, stop };
};

describe('signIn OAuth abandonment', () => {
	beforeEach(async () => {
		window.localStorage.clear();
		clearOAuthFlowInitiatedInThisContext();
		oAuthStore.setAuthConfig(cognitoConfig as any);
		mockAssertUserNotAuthenticated.mockResolvedValue(undefined);
		mockSignInWithSRP.mockResolvedValue({
			isSignedIn: true,
			nextStep: { signInStep: 'DONE' },
		});
	});

	afterEach(() => {
		jest.clearAllMocks();
		clearOAuthFlowInitiatedInThisContext();
		window.localStorage.clear();
	});

	it('clears an owned incomplete OAuth flow before starting password sign-in', async () => {
		await storeOwnedInflightFlow();
		const { errors, stop } = listenForRedirectFailure();

		await signIn(mockCtx, {
			username: 'username',
			password: 'password',
		});
		stop();

		expect(mockAssertUserNotAuthenticated).toHaveBeenCalledTimes(1);
		expect(mockSignInWithSRP).toHaveBeenCalledTimes(1);
		expect(errors).toHaveLength(1);
		expect(errors[0].message).toBe('User cancelled OAuth flow.');
		await expectStoredOAuthFlow(false, ownedState);
	});

	it('does not clear an inflight OAuth flow owned by another context', async () => {
		await storeOwnedInflightFlow('other-context-state');

		await signIn(mockCtx, {
			username: 'username',
			password: 'password',
		});

		expect(mockSignInWithSRP).toHaveBeenCalledTimes(1);
		await expectStoredOAuthFlow(true, 'other-context-state');
	});

	it('does not clear the OAuth flow when sign-in is rejected because a user is authenticated', async () => {
		await storeOwnedInflightFlow();
		const error = new Error('already authenticated');
		mockAssertUserNotAuthenticated.mockRejectedValue(error);

		await expect(
			signIn(mockCtx, {
				username: 'username',
				password: 'password',
			}),
		).rejects.toBe(error);

		expect(mockSignInWithSRP).not.toHaveBeenCalled();
		await expectStoredOAuthFlow(true, ownedState);
	});
});
