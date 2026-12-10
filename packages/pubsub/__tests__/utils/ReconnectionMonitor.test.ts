// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import {
	ReconnectEvent,
	ReconnectionMonitor,
} from '../../src/utils/ReconnectionMonitor';
import {
	RECONNECT_DELAY,
	RECONNECT_INTERVAL,
} from '../../src/Providers/constants';

describe('ReconnectionMonitor', () => {
	beforeEach(() => {
		jest.useFakeTimers();
	});

	afterEach(() => {
		jest.useRealTimers();
	});

	it('does not start a periodic interval when HALT_RECONNECT is called synchronously during reconnect', () => {
		const monitor = new ReconnectionMonitor();
		const next = jest.fn(() => {
			monitor.record(ReconnectEvent.HALT_RECONNECT);
		});
		monitor.addObserver({ next, error: jest.fn(), complete: jest.fn() });

		monitor.record(ReconnectEvent.START_RECONNECT);
		jest.advanceTimersByTime(RECONNECT_DELAY);

		expect(next).toHaveBeenCalledTimes(1);
		expect(jest.getTimerCount()).toBe(0);

		jest.advanceTimersByTime(RECONNECT_INTERVAL * 3);
		expect(next).toHaveBeenCalledTimes(1);
	});

	it('clears pending reconnect timers when close() is called', () => {
		const monitor = new ReconnectionMonitor();
		const next = jest.fn();
		const complete = jest.fn();
		monitor.addObserver({ next, error: jest.fn(), complete });

		monitor.record(ReconnectEvent.START_RECONNECT);
		expect(jest.getTimerCount()).toBe(1);

		monitor.close();
		expect(complete).toHaveBeenCalledTimes(1);
		expect(jest.getTimerCount()).toBe(0);

		jest.advanceTimersByTime(RECONNECT_DELAY + RECONNECT_INTERVAL);
		expect(next).not.toHaveBeenCalled();
	});
});
