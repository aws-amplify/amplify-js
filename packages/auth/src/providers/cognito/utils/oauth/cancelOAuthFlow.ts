// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { OAuthStore } from '../types';

import { createOAuthError } from './createOAuthError';
import { handleFailure } from './handleFailure';

/**
 * How long after focus returns a completed native provider sheet should have
 * resumed navigation. If no unload starts within this period, the sheet was
 * dismissed and the pending navigation was dropped by the browser.
 */
const LEAVE_AFTER_FOCUS_MS = 500;

/**
 * Cancelling a native sheet can also allow the pending navigation to continue
 * towards the provider's web page. A completed flow replaces this page shortly
 * after focus returns, so still being here after this longer period means the
 * navigation did not complete and the flow must not remain inflight.
 */
const REPLACE_AFTER_FOCUS_MS = 5000;

const OAUTH_RESPONSE_PARAMS = ['code', 'error', 'access_token', 'id_token'];

const hasOAuthResponseParams = (): boolean => {
	const { search, hash } = window.location;
	const searchParams = new URLSearchParams(search);
	const hashParams = new URLSearchParams(
		hash.startsWith('#') ? hash.substring(1) : hash,
	);

	return OAUTH_RESPONSE_PARAMS.some(
		param => searchParams.has(param) || hashParams.has(param),
	);
};

export const listenForOAuthFlowCancellation = (store: OAuthStore) => {
	let didLoseFocus = false;
	let isLeaving = false;
	let isSettled = false;
	let isCancelling = false;
	let isFocusEvaluationScheduled = false;
	const timeoutIds = new Set<ReturnType<typeof setTimeout>>();

	const clearPendingTimeouts = () => {
		timeoutIds.forEach(timeoutId => {
			clearTimeout(timeoutId);
		});
		timeoutIds.clear();
	};

	const removeListeners = () => {
		window.removeEventListener('pageshow', handleCancelOAuthFlow);
		window.removeEventListener('blur', handleBlur);
		window.removeEventListener('focus', handleFocus);
		window.removeEventListener('beforeunload', handlePageLeave);
		window.removeEventListener('pagehide', handlePageLeave);
	};

	const settleListeners = () => {
		if (isSettled) {
			return;
		}
		isSettled = true;
		clearPendingTimeouts();
		removeListeners();
	};

	const cancelFlow = async () => {
		if (isSettled || isCancelling) {
			return;
		}

		isCancelling = true;
		try {
			if (!(await store.loadOAuthInFlight())) {
				settleListeners();

				return;
			}

			settleListeners();
			await handleFailure(createOAuthError('User cancelled OAuth flow.'));
		} finally {
			isCancelling = false;
		}
	};

	const schedule = (callback: () => void, delay: number) => {
		const timeoutId = setTimeout(() => {
			timeoutIds.delete(timeoutId);
			callback();
		}, delay);
		timeoutIds.add(timeoutId);
	};

	async function handleCancelOAuthFlow(event: PageTransitionEvent) {
		if (isSettled) {
			return;
		}

		const isBfcache = event.persisted;
		if (isBfcache) {
			isLeaving = false;
			await cancelFlow();

			return;
		}

		settleListeners();
	}

	function handleBlur() {
		didLoseFocus = true;
	}

	function handlePageLeave() {
		isLeaving = true;
	}

	function evaluatePossibleCancellation(ignorePageLeave: boolean) {
		if (isSettled || (isLeaving && !ignorePageLeave)) {
			return;
		}

		// A redirect response is already being processed by the OAuth listener.
		if (hasOAuthResponseParams()) {
			settleListeners();

			return;
		}

		cancelFlow().catch(() => undefined);
	}

	function handleFocus() {
		if (!didLoseFocus || isSettled || isFocusEvaluationScheduled) {
			return;
		}
		isFocusEvaluationScheduled = true;

		// Native provider sheets (notably Sign in with Apple on iOS Safari) blur
		// and refocus this window without producing a cancellation callback. When
		// the sheet completes, the interrupted navigation resumes and unloads this
		// page; when it is dismissed, focus returns but no navigation follows.
		schedule(() => {
			evaluatePossibleCancellation(false);
		}, LEAVE_AFTER_FOCUS_MS);
		schedule(() => {
			evaluatePossibleCancellation(true);
		}, REPLACE_AFTER_FOCUS_MS);
	}

	window.addEventListener('pageshow', handleCancelOAuthFlow);
	window.addEventListener('blur', handleBlur);
	window.addEventListener('focus', handleFocus);
	window.addEventListener('beforeunload', handlePageLeave);
	window.addEventListener('pagehide', handlePageLeave);
};
