// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { EventBuffer } from '../../../src/utils';

describe('EventBuffer', () => {
	interface TestEvent {
		id: string;
		timestamp: number;
	}

	it('append events in order', done => {
		const result: TestEvent[] = [];
		const eventBuffer = new EventBuffer<TestEvent>(
			{
				bufferSize: 2,
				flushSize: 1,
				flushInterval: 25,
			},
			() => events => {
				result.push(...events);

				return Promise.resolve([]);
			},
		);

		const testEvents: TestEvent[] = [
			{ id: '1', timestamp: 1 },
			{ id: '2', timestamp: 2 },
		];
		testEvents.forEach(x => {
			eventBuffer.append(x);
		});
		setTimeout(() => {
			eventBuffer.release();
			expect(result[0]).toEqual(testEvents[0]);
			expect(result[1]).toEqual(testEvents[1]);
			done();
		}, 100);
	});

	it('flush all events at once', done => {
		const results: number[] = [];
		const testEvents: TestEvent[] = [
			{ id: '1', timestamp: 1 },
			{ id: '2', timestamp: 2 },
			{ id: '3', timestamp: 3 },
		];

		const eventBuffer = new EventBuffer<TestEvent>(
			{
				bufferSize: 3,
				flushSize: 1,
				flushInterval: 25,
			},
			() => events => {
				results.push(events.length);

				return Promise.resolve(events);
			},
		);

		testEvents.forEach(x => {
			eventBuffer.append(x);
		});
		setTimeout(() => {
			eventBuffer.release();
			expect(results.filter(x => x === testEvents.length).length).toEqual(1);
			expect(results.filter(x => x !== testEvents.length).length).toEqual(
				results.length - 1,
			);
			done();
		}, 100);
		eventBuffer.flushAll();
	});

	it('release all resources', done => {
		const results: TestEvent[] = [];
		const testEvents: TestEvent[] = [
			{ id: '1', timestamp: 1 },
			{ id: '2', timestamp: 2 },
			{ id: '3', timestamp: 3 },
		];

		const eventBuffer = new EventBuffer<TestEvent>(
			{
				bufferSize: 3,
				flushSize: 1,
				flushInterval: 25,
			},
			() => events => {
				results.push(...events);

				return Promise.resolve([]);
			},
		);

		testEvents.forEach(x => {
			eventBuffer.append(x);
		});
		setTimeout(() => {
			eventBuffer.release();
		}, 100);
		eventBuffer.append({ id: '4', timestamp: 4 });

		setTimeout(() => {
			expect(results.length).toEqual(testEvents.length);
			expect(results.filter(x => x.timestamp > results.length).length).toEqual(
				0,
			);
			done();
		}, 150);
	});

	describe('release()', () => {
		afterEach(() => {
			jest.useRealTimers();
		});

		it('clears the flush interval so the released buffer is not ticked forever', () => {
			jest.useFakeTimers();

			const eventBuffer = new EventBuffer<TestEvent>(
				{
					bufferSize: 10,
					flushSize: 1,
					flushInterval: 25,
				},
				() => () => Promise.resolve([]),
			);

			expect(jest.getTimerCount()).toEqual(1);

			eventBuffer.release();

			expect(jest.getTimerCount()).toEqual(0);
		});

		it('drops the events it still holds and never submits what is appended afterwards', async () => {
			jest.useFakeTimers();

			const failedEvent: TestEvent = { id: '1', timestamp: 1 };
			const analyticsClient = jest.fn(() => Promise.resolve([failedEvent]));
			const eventBuffer = new EventBuffer<TestEvent>(
				{
					bufferSize: 10,
					flushSize: 1,
					flushInterval: 25,
				},
				() => analyticsClient,
			);

			// the first flush failed and its event was reinserted for resend
			eventBuffer.append(failedEvent);
			jest.advanceTimersByTime(25);
			await Promise.resolve();
			expect(eventBuffer.length).toEqual(1);

			// release() does not flush: what has not been sent yet is dropped
			eventBuffer.release();
			expect(eventBuffer.length).toEqual(0);

			// and a caller that still holds the released buffer cannot get anything sent through it
			eventBuffer.append({ id: '2', timestamp: 2 });
			jest.advanceTimersByTime(25 * 4);
			await Promise.resolve();

			expect(analyticsClient).toHaveBeenCalledTimes(1);
			expect(eventBuffer.length).toEqual(1);
		});
	});
});
