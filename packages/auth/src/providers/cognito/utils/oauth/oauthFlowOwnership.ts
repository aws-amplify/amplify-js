// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { createOAuthError } from './createOAuthError';
import { handleFailure } from './handleFailure';
import { oAuthStore } from './oAuthStore';

const oauthStatesInitiatedInThisContext = new Map<string, string>();

export const markOAuthFlowInitiatedInThisContext = (
	clientId: string,
	state: string,
): void => {
	oauthStatesInitiatedInThisContext.set(clientId, state);
};

export const getOAuthStateInitiatedInThisContext = (
	clientId: string,
): string | undefined => oauthStatesInitiatedInThisContext.get(clientId);

export const clearOAuthFlowInitiatedInThisContext = (): void => {
	oauthStatesInitiatedInThisContext.clear();
};

/**
 * Abandons an incomplete full-page redirect owned by this JavaScript context
 * because the user has explicitly started a non-OAuth sign-in. The ownership
 * check is required because the inflight state is shared across tabs: a sign-in
 * in one tab must never cancel another tab's OAuth flow.
 */
export const abandonOAuthFlowInitiatedInThisContext = async (
	clientId?: string,
): Promise<void> => {
	if (!clientId) {
		return;
	}

	const ownedState = getOAuthStateInitiatedInThisContext(clientId);
	if (!ownedState) {
		return;
	}

	const [storedState, isInflight] = await Promise.all([
		oAuthStore.loadOAuthState(),
		oAuthStore.loadOAuthInFlight(),
	]);
	if (!isInflight || storedState !== ownedState) {
		return;
	}

	await handleFailure(createOAuthError('User cancelled OAuth flow.'));
	oauthStatesInitiatedInThisContext.delete(clientId);
};
