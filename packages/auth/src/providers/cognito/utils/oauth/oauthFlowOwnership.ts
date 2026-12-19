// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { createOAuthError } from './createOAuthError';
import { handleFailure } from './handleFailure';
import { oAuthStore } from './oAuthStore';

const oauthStatesInitiatedInThisContext = new Map<string, string>();
const OAUTH_RESPONSE_PARAMETERS = ['code', 'error', 'access_token', 'id_token'];

export const markOAuthFlowInitiatedInThisContext = (
	clientId: string,
	state: string,
): void => {
	oauthStatesInitiatedInThisContext.set(clientId, state);
};

export const getOAuthStateInitiatedInThisContext = (
	clientId: string,
): string | undefined => oauthStatesInitiatedInThisContext.get(clientId);

// Implicit responses can arrive through a fragment-only navigation, which
// preserves this JavaScript context. Their presence means the flow is being
// completed rather than abandoned.
export const hasOAuthResponseForStateInThisContext = (
	state: string,
): boolean => {
	if (typeof window === 'undefined') {
		return false;
	}

	const searchParams = new URLSearchParams(window.location.search);
	const hashParams = new URLSearchParams(
		window.location.hash.replace(/^#/, ''),
	);
	const hasMatchingState =
		searchParams.get('state') === state || hashParams.get('state') === state;

	return (
		hasMatchingState &&
		OAUTH_RESPONSE_PARAMETERS.some(
			parameter => searchParams.has(parameter) || hashParams.has(parameter),
		)
	);
};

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
	if (
		!isInflight ||
		storedState !== ownedState ||
		hasOAuthResponseForStateInThisContext(ownedState)
	) {
		return;
	}

	await handleFailure(createOAuthError('User cancelled OAuth flow.'));
	oauthStatesInitiatedInThisContext.delete(clientId);
};
