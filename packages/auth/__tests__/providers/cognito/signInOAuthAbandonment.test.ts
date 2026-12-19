// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { Hub } from '@aws-amplify/core';
import { createMockAmplifyContext } from '@aws-amplify/core/internals/testing';

import { signIn } from '../../../src/providers/cognito/apis/signIn';
import { signInWithRedirect } from '../../../src/providers/cognito/apis/signInWithRedirect';
import { signInWithSRP } from '../../../src/providers/cognito/apis/signInWithSRP';
import { assertUserNotAuthenticated } from '../../../src/providers/cognito/utils/signInHelpers';
import { oAuthStore } from '../../../src/providers/cognito/utils/oauth/oAuthStore';
import {
	clearOAuthFlowInitiatedInThisContext,
	markOAuthFlowInitiatedInThisContext,
} from '../../../src/providers/cognito/utils/oauth/oauthFlowOwnership';
import { openAuthSession } from '../../../src/utils';
import { mockAuthConfigWithOAuth } from '../../mockData';

jest.mock('@aws-amplify/core/internals/utils', () => ({
	...jest.requireActual('@aws-amplify/core/internals/utils'),
	isBrowser: jest.fn(() => true),
}));
jest.mock('../../../src/providers/cognito/apis/signInWithCustomAuth');
jest.mock('../../../src/providers/cognito/apis/signInWithCustomSRPAuth');
jest.mock('../../../src/providers/cognito/apis/signInWithSRP');
jest.mock('../../../src/providers/cognito/apis/signInWithUserPassword');
jest.mock('../../../src/providers/cognito/apis/signInWithUserAuth');
jest.mock('../../../src/providers/cognito/utils/signInHelpers');
jest.mock('../../../src/utils', () => ({
	...jest.requireActual('../../../src/utils'),
	openAuthSession: jest.fn(),
}));

const mockAssertUserNotAuthenticated = assertUserNotAuthenticated as jest.Mock;
const mockSignInWithSRP = signInWithSRP as jest.Mock;
const mockOpenAuthSession = openAuthSession as jest.Mock;

const cognitoConfig = mockAuthConfigWithOAuth.Auth.Cognito;
const { userPoolClientId } = cognitoConfig;
const ownedState = 'owned-state';
const mockCtx = createMockAmplifyContext(mockAuthConfigWithOAuth);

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
	beforeEach(() => {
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
		window.history.replaceState({}, '', '/');
	});

	it('clears an incomplete flow when the redirect never navigates away before password sign-in', async () => {
		mockOpenAuthSession.mockResolvedValue(undefined);
		await signInWithRedirect(mockCtx, {
			provider: 'Apple',
		});

		expect(mockOpenAuthSession).toHaveBeenCalledTimes(1);
		expect(await oAuthStore.loadOAuthInFlight()).toBe(true);
		expect(await oAuthStore.loadOAuthState()).toEqual(expect.any(String));
		expect(await oAuthStore.loadPKCE()).toEqual(expect.any(String));

		const { errors, stop } = listenForRedirectFailure();
		await signIn(mockCtx, {
			username: 'username',
			password: 'password',
		});
		stop();

		expect(mockSignInWithSRP).toHaveBeenCalledTimes(1);
		expect(errors).toHaveLength(1);
		expect(errors[0].message).toBe('User cancelled OAuth flow.');
		expect(await oAuthStore.loadOAuthInFlight()).toBe(false);
		expect(await oAuthStore.loadOAuthState()).toBeNull();
		expect(await oAuthStore.loadPKCE()).toBeNull();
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

	it('does not clear an owned OAuth flow whose implicit response is present', async () => {
		await storeOwnedInflightFlow();
		window.history.replaceState(
			{},
			'',
			'/#access_token=test-token&state=owned-state',
		);

		await signIn(mockCtx, {
			username: 'username',
			password: 'password',
		});

		expect(mockSignInWithSRP).toHaveBeenCalledTimes(1);
		await expectStoredOAuthFlow(true, ownedState);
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
