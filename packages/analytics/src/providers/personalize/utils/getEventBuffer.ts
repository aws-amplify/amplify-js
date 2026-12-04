// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import {
	AWSCredentials,
	haveCredentialsChanged,
} from '@aws-amplify/core/internals/utils';
import {
	PersonalizeEventsClient,
	PutEventsCommand,
} from '@aws-sdk/client-personalize-events';

import { EventBuffer, IAnalyticsClient, groupBy } from '../../../utils';
import { PersonalizeBufferConfig, PersonalizeBufferEvent } from '../types';

/**
 * These Records hold cached event buffers and AWS clients.
 * The hash key is determined by the region and session,
 * consisting of a combined value comprising [region, sessionToken, identityId].
 *
 * Only one active session should exist at any given moment.
 * When a new session is initiated, the previous ones should be released.
 * */
const eventBufferMap: Record<string, EventBuffer<PersonalizeBufferEvent>> = {};
const cachedClients: Record<string, [PersonalizeEventsClient, AWSCredentials]> =
	{};

const DELIMITER = '#';

const createPutEventsCommand = (
	ids: string,
	events: PersonalizeBufferEvent[],
): PutEventsCommand => {
	const [trackingId, sessionId, userId] = ids.split(DELIMITER);

	return new PutEventsCommand({
		trackingId,
		sessionId,
		userId,
		eventList: events.map(event => ({
			eventId: event.event.eventId,
			eventType: event.event.eventType,
			properties: JSON.stringify(event.event.properties),
			sentAt: new Date(event.timestamp),
		})),
	});
};

const submitEvents = async (
	events: PersonalizeBufferEvent[],
	client: PersonalizeEventsClient,
): Promise<PersonalizeBufferEvent[]> => {
	const groupedByIds = Object.entries(
		groupBy(
			event =>
				[event.trackingId, event.sessionId, event.userId]
					.filter(id => !!id)
					.join(DELIMITER),
			events,
		),
	);

	const requests = groupedByIds
		.map(([ids, groupedEvents]) => createPutEventsCommand(ids, groupedEvents))
		.map(command => client.send(command));

	await Promise.allSettled(requests);

	return Promise.resolve([]);
};

export const getEventBuffer = ({
	region,
	flushSize,
	flushInterval,
	bufferSize,
	credentials,
	identityId,
	userAgentValue,
}: PersonalizeBufferConfig): EventBuffer<PersonalizeBufferEvent> => {
	const sessionIdentityKey = [region, identityId].filter(x => !!x).join('-');
	const [cachedClient, cachedCredentials] =
		cachedClients[sessionIdentityKey] ?? [];
	let credentialsHaveChanged = false;

	// Check if credentials have changed for the cached client
	if (cachedClient) {
		credentialsHaveChanged = haveCredentialsChanged(
			cachedCredentials,
			credentials,
		);
	}

	if (!eventBufferMap[sessionIdentityKey] || credentialsHaveChanged) {
		const getClient = (): IAnalyticsClient<PersonalizeBufferEvent> => {
			if (!cachedClient || credentialsHaveChanged) {
				cachedClients[sessionIdentityKey] = [
					new PersonalizeEventsClient({
						region,
						credentials,
						customUserAgent: userAgentValue,
					}),
					credentials,
				];
			}

			const [personalizeClient] = cachedClients[sessionIdentityKey];

			return events => submitEvents(events, personalizeClient);
		};

		// The buffer this call replaces when the credentials of the same identity have changed. It is
		// not released by the loop below, which only covers the other sessions.
		const replacedEventBuffer = credentialsHaveChanged
			? eventBufferMap[sessionIdentityKey]
			: undefined;

		eventBufferMap[sessionIdentityKey] =
			new EventBuffer<PersonalizeBufferEvent>(
				{
					bufferSize,
					flushSize,
					flushInterval,
				},
				getClient,
			);

		if (replacedEventBuffer) {
			replacedEventBuffer.flushAll().finally(() => {
				replacedEventBuffer.release();
			});
			// Drop the client cached for the previous credentials, or the next call would see the credentials
			// change again and replace the new buffer: the final flush above caches another such client when
			// it has events to send, and otherwise the entry from an earlier flush is still there. Like a
			// buffer created for a new session, the new buffer caches its own client with its first flush.
			delete cachedClients[sessionIdentityKey];
		}

		const releaseSessionKeys = Object.keys(eventBufferMap).filter(
			key => key !== sessionIdentityKey,
		);
		for (const releaseSessionKey of releaseSessionKeys) {
			eventBufferMap[releaseSessionKey].flushAll().finally(() => {
				eventBufferMap[releaseSessionKey].release();
				delete eventBufferMap[releaseSessionKey];
				delete cachedClients[releaseSessionKey];
			});
		}
	}

	return eventBufferMap[sessionIdentityKey];
};
