// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { createMockAmplifyContext } from '@aws-amplify/core/internals/testing';

import { signIn } from '../../../src/providers/cognito/apis/signIn';
import { signInWithSRP } from '../../../src/providers/cognito/apis/signInWithSRP';
import { assertUserNotAuthenticated } from '../../../src/providers/cognito/utils/signInHelpers';
import { abandonOAuthFlowInitiatedInThisContext } from '../../../src/providers/cognito/utils/oauth/oauthFlowOwnership';

jest.mock('../../../src/providers/cognito/apis/signInWithCustomAuth');
jest.mock('../../../src/providers/cognito/apis/signInWithCustomSRPAuth');
jest.mock('../../../src/providers/cognito/apis/signInWithSRP');
jest.mock('../../../src/providers/cognito/apis/signInWithUserPassword');
jest.mock('../../../src/providers/cognito/apis/signInWithUserAuth');
jest.mock('../../../src/providers/cognito/utils/signInHelpers');
jest.mock('../../../src/providers/cognito/utils/oauth/oauthFlowOwnership');

const mockAssertUserNotAuthenticated = assertUserNotAuthenticated as jest.Mock;
const mockAbandonOAuthFlow =
	abandonOAuthFlowInitiatedInThisContext as jest.Mock;
const mockSignInWithSRP = signInWithSRP as jest.Mock;

const userPoolClientId = 'test-client-id';
const mockCtx = createMockAmplifyContext({
	Auth: {
		Cognito: {
			userPoolClientId,
			userPoolId: 'us-east-1_test-id',
		},
	},
});

describe('signIn OAuth abandonment', () => {
	beforeEach(() => {
		mockAssertUserNotAuthenticated.mockResolvedValue(undefined);
		mockAbandonOAuthFlow.mockResolvedValue(undefined);
		mockSignInWithSRP.mockResolvedValue({
			isSignedIn: true,
			nextStep: { signInStep: 'DONE' },
		});
	});

	afterEach(() => {
		jest.clearAllMocks();
	});

	it('abandons an owned incomplete OAuth flow before starting password sign-in', async () => {
		await signIn(mockCtx, {
			username: 'username',
			password: 'password',
		});

		expect(mockAssertUserNotAuthenticated).toHaveBeenCalledTimes(1);
		expect(mockAbandonOAuthFlow).toHaveBeenCalledWith(userPoolClientId);
		expect(mockSignInWithSRP).toHaveBeenCalledTimes(1);
		expect(mockAbandonOAuthFlow.mock.invocationCallOrder[0]).toBeGreaterThan(
			mockAssertUserNotAuthenticated.mock.invocationCallOrder[0],
		);
		expect(mockSignInWithSRP.mock.invocationCallOrder[0]).toBeGreaterThan(
			mockAbandonOAuthFlow.mock.invocationCallOrder[0],
		);
	});

	it('does not abandon the OAuth flow when sign-in is rejected because a user is authenticated', async () => {
		const error = new Error('already authenticated');
		mockAssertUserNotAuthenticated.mockRejectedValue(error);

		await expect(
			signIn(mockCtx, {
				username: 'username',
				password: 'password',
			}),
		).rejects.toBe(error);

		expect(mockAbandonOAuthFlow).not.toHaveBeenCalled();
		expect(mockSignInWithSRP).not.toHaveBeenCalled();
	});
});
