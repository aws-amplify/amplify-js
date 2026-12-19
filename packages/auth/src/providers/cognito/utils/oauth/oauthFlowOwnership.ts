// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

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
