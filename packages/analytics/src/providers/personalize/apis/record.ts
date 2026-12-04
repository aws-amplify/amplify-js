// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import {
	AWSCredentials,
	AnalyticsAction,
	resolveCtxArgs,
} from '@aws-amplify/core/internals/utils';
import { AmplifyContext, ConsoleLogger } from '@aws-amplify/core';

import {
	PersonalizeBufferConfig,
	PersonalizeBufferEvent,
	RecordInput,
} from '../types';
import {
	autoTrackMedia,
	getEventBuffer,
	resolveCachedSession,
	resolveConfig,
	updateCachedSession,
} from '../utils';
import {
	getAnalyticsUserAgentString,
	isAnalyticsEnabled,
	resolveCredentials,
} from '../../../utils';
import {
	IDENTIFY_EVENT_TYPE,
	MEDIA_AUTO_TRACK_EVENT_TYPE,
} from '../utils/constants';
import { AnalyticsValidationErrorCode } from '../../../errors';

const logger = new ConsoleLogger('Personalize');

type EventBufferConfigOfSession = Pick<
	PersonalizeBufferConfig,
	'region' | 'bufferSize' | 'flushSize' | 'flushInterval'
>;

/**
 * Returns the event buffer of the session that the given credentials belong to.
 */
const getEventBufferOfSession = (
	{ region, bufferSize, flushSize, flushInterval }: EventBufferConfigOfSession,
	{
		credentials,
		identityId,
	}: { credentials: AWSCredentials; identityId?: string },
) =>
	getEventBuffer({
		region,
		bufferSize,
		flushSize,
		flushInterval,
		credentials,
		identityId,
		userAgentValue: getAnalyticsUserAgentString(AnalyticsAction.Record),
	});

/**
 * Appends an event to the event buffer of the session that is current when the call is made, flushing the
 * buffer when it is full.
 */
const recordToCurrentEventBuffer = (
	ctx: AmplifyContext,
	config: EventBufferConfigOfSession,
	event: PersonalizeBufferEvent,
): void => {
	resolveCredentials(ctx)
		.then(session => {
			const eventBuffer = getEventBufferOfSession(config, session);

			eventBuffer.append(event);

			if (eventBuffer.length >= config.bufferSize) {
				eventBuffer.flushAll();
			}
		})
		.catch(e => {
			logger.warn('Failed to record event.', e);
		});
};

export function record(ctx: AmplifyContext, input: RecordInput): void;

/**
 * Record one analytic event and send it to Personalize. Events will be buffered and periodically sent to Amazon
 * Personalize.
 *
 * For more examples, you can refer to {@link https://docs.amplify.aws/javascript/build-a-backend/more-features/analytics/personalize-recommendations/#working-with-the-api the API usage guidance.}
 *
 * @param input The input object used to construct the request.
 *
 * @throws validation: {@link AnalyticsValidationErrorCode} - Thrown when the provided parameters or library
 *  configuration is incorrect.
 *
 * @example
 * ```ts
 * // Record an `Identify` event to Personalize.
 * record({
 *   eventType: "Identify",
 *   properties: {
 *     userId: "<USER_ID>"
 *   }
 * });
 * ```
 * @param input - The event to record.
 *
 * @returns void
 */
export function record(input: RecordInput): void;
export function record(...args: any[]): void {
	const [ctx, input] = resolveCtxArgs<[RecordInput]>(args);
	const { userId, eventId, eventType, properties } = input;

	if (!isAnalyticsEnabled()) {
		logger.debug('Analytics is disabled, event will not be recorded.');

		return;
	}

	const { trackingId, ...eventBufferConfig } = resolveConfig(ctx);
	resolveCredentials(ctx)
		.then(async session => {
			const timestamp = Date.now();
			const { sessionId: cachedSessionId, userId: cachedUserId } =
				await resolveCachedSession();
			if (eventType === IDENTIFY_EVENT_TYPE) {
				updateCachedSession(
					typeof properties.userId === 'string' ? properties.userId : '',
					cachedSessionId,
					cachedUserId,
				);
			} else if (userId) {
				updateCachedSession(userId, cachedSessionId, cachedUserId);
			}

			const { sessionId: updatedSessionId, userId: updatedUserId } =
				await resolveCachedSession();

			const eventBuffer = getEventBufferOfSession(eventBufferConfig, session);

			if (eventType === MEDIA_AUTO_TRACK_EVENT_TYPE) {
				autoTrackMedia(
					{
						trackingId,
						sessionId: updatedSessionId,
						userId: updatedUserId,
						event: {
							eventId,
							eventType,
							properties,
						},
					},
					// Media events keep arriving after this call returns, and the buffer resolved above is
					// released when the identity or the credentials change. Resolve the buffer again for every
					// event, as this function does for every call, so the events follow the session that is
					// current when they are recorded.
					event => {
						recordToCurrentEventBuffer(ctx, eventBufferConfig, event);
					},
				);
			} else {
				eventBuffer.append({
					trackingId,
					sessionId: updatedSessionId,
					userId: updatedUserId,
					event: {
						eventId,
						eventType,
						properties,
					},
					timestamp,
				});
			}

			if (eventBuffer.length >= eventBufferConfig.bufferSize) {
				eventBuffer.flushAll();
			}
		})
		.catch(e => {
			logger.warn('Failed to record event.', e);
		});
}
