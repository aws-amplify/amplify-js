import { createMockAmplifyContext } from '@aws-amplify/core/internals/testing';
import { Observable, Observer } from 'rxjs';
import { Reachability } from '@aws-amplify/core/internals/utils';
import { ConsoleLogger } from '@aws-amplify/core';
import { MESSAGE_TYPES } from '../src/Providers/constants';
import * as constants from '../src/Providers/constants';

import {
	delay,
	FakeWebSocketInterface,
	replaceConstant,
} from '../__tests__/helpers';
import { ConnectionState as CS } from '../src/types/PubSub';
import { CONNECTION_CHANGE } from '../src/utils/ConnectionStateMonitor';

import { AWSAppSyncRealTimeProvider } from '../src/Providers/AWSAppSyncRealTimeProvider';
import { isCustomDomain } from '../src/Providers/AWSWebSocketProvider/appsyncUrl';
import * as authHeadersModule from '../src/Providers/AWSWebSocketProvider/authHeaders';

// Mock all calls to signRequest
jest.mock('@aws-amplify/core/internals/aws-client-utils', () => {
	const original = jest.requireActual(
		'@aws-amplify/core/internals/aws-client-utils',
	);
	return {
		...original,
		signRequest: (_request: any, _options: any) => {
			return {
				method: 'test',
				headers: { test: 'test' },
				url: new URL('http://example/'),
			};
		},
	};
});

// Mock all calls to signRequest
jest.mock('@aws-amplify/core', () => {
	const original = jest.requireActual('@aws-amplify/core');
	const session = {
		tokens: {
			accessToken: {
				toString: () => 'test',
			},
		},
		credentials: {
			accessKeyId: 'test',
			secretAccessKey: 'test',
		},
	};
	return {
		...original,
		fetchAuthSession: (_request: any, _options: any) => {
			return Promise.resolve(session);
		},
		getGlobalContext: () => ({
			resourcesConfig: {},
			libraryOptions: {},
			token: Object.freeze({ value: Symbol('testContextToken') }),
			fetchAuthSession: async () => session,
			clearCredentials: async () => undefined,
			getTokens: async () => undefined,
			[original.AMPLIFY_CONTEXT_BRAND]: true,
		}),
		Amplify: {
			Auth: {
				fetchAuthSession: async () => session,
			},
		},
		browserOrNode() {
			return {
				isBrowser: true,
				isNode: false,
			};
		},
	};
});

describe('AWSAppSyncRealTimeProvider', () => {
	describe('isCustomDomain()', () => {
		test('Custom domain returns `true`', () => {
			const result = isCustomDomain('https://unit-test.testurl.com/graphql');
			expect(result).toBe(true);
		});

		test('Non-custom domain returns `false`', () => {
			const result = isCustomDomain(
				'https://12345678901234567890123456.appsync-api.us-west-2.amazonaws.com/graphql',
			);
			expect(result).toBe(false);
		});

		test('Non-custom domain in the amazonaws.com.cn subdomain space returns `false`', () => {
			const result = isCustomDomain(
				'https://12345678901234567890123456.appsync-api.cn-north-1.amazonaws.com.cn/graphql',
			);
			expect(result).toBe(false);
		});
	});

	describe('getProviderName()', () => {
		test('returns the provider name', () => {
			const provider = new AWSAppSyncRealTimeProvider();
			expect(provider.getProviderName()).toEqual('AWSAppSyncRealTimeProvider');
		});
	});

	describe('subscribe()', () => {
		test('returns an observable', () => {
			const provider = new AWSAppSyncRealTimeProvider();
			expect(provider.subscribe({})).toBeInstanceOf(Observable);
		});

		describe('returned observer', () => {
			describe('connection logic with mocked websocket', () => {
				let fakeWebSocketInterface: FakeWebSocketInterface;
				const loggerSpy: jest.SpyInstance = jest.spyOn(
					ConsoleLogger.prototype,
					'_log',
				);

				let provider: AWSAppSyncRealTimeProvider;
				let reachabilityObserver: Observer<{ online: boolean }>;

				beforeEach(async () => {
					// Set the network to "online" for these tests
					jest
						.spyOn(Reachability.prototype, 'networkMonitor')
						.mockImplementationOnce(() => {
							return new Observable(observer => {
								reachabilityObserver = observer;
							});
						})
						// Twice because we subscribe to get the initial state then again to monitor reachability
						.mockImplementationOnce(() => {
							return new Observable(observer => {
								reachabilityObserver = observer;
							});
						});

					fakeWebSocketInterface = new FakeWebSocketInterface();
					provider = new AWSAppSyncRealTimeProvider();

					// Saving this spy and resetting it by hand causes badness
					//     Saving it causes new websockets to be reachable across past tests that have not fully closed
					//     Resetting it proactively causes those same past tests to be dealing with null while they reach a settled state
					jest
						.spyOn(provider as any, '_getNewWebSocket')
						.mockImplementation(() => {
							fakeWebSocketInterface.newWebSocket();
							return fakeWebSocketInterface.webSocket as WebSocket;
						});

					// Reduce retry delay for tests to 100ms
					Object.defineProperty(constants, 'MAX_DELAY_MS', {
						value: 100,
					});
					// Reduce retry delay for tests to 100ms
					Object.defineProperty(constants, 'RECONNECT_DELAY', {
						value: 100,
					});
					// Reduce the keep alive heartbeat to 10ms
					Object.defineProperty(constants, 'DEFAULT_KEEP_ALIVE_HEARTBEAT_TIMEOUT', {
						value: 10,
					});
				});

				afterEach(async () => {
					provider?.close();
					await fakeWebSocketInterface?.closeInterface();
					fakeWebSocketInterface?.teardown();
					loggerSpy.mockClear();
				});

				test('standard subscription / unsubscription steps through the expected connection states', async () => {
					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					const subscription = observer.subscribe({
						next: () => {},
						error: x => {},
					});

					// Wait for the socket to be ready
					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.sendMessage(
						new MessageEvent('start_ack', {
							data: JSON.stringify({
								type: MESSAGE_TYPES.GQL_START_ACK,
								payload: { connectionTimeoutMs: 100 },
								id: fakeWebSocketInterface?.webSocket.subscriptionId,
							}),
						}),
					);

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);
					expect(fakeWebSocketInterface?.observedConnectionStates).toEqual([
						CS.Disconnected,
						CS.Connecting,
						CS.Connected,
					]);

					subscription.unsubscribe();

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectedPendingDisconnect,
					]);

					expect(fakeWebSocketInterface?.observedConnectionStates).toEqual([
						CS.Disconnected,
						CS.Connecting,
						CS.Connected,
						CS.ConnectedPendingDisconnect,
						CS.Disconnected,
					]);
				});

				test('returns error when no appSyncGraphqlEndpoint is provided', async () => {
					expect.assertions(2);
					const mockError = jest.fn();

					const provider = new AWSAppSyncRealTimeProvider();

					await Promise.resolve(
						provider.subscribe({}).subscribe({
							error(err) {
								expect(err.errors[0].message).toEqual(
									'Subscribe only available for AWS AppSync endpoint',
								);
								mockError();
							},
						}),
					);

					expect(mockError).toHaveBeenCalled();
				});

				test('subscription waiting for onopen with ws://localhost:8080 goes untranslated', async () => {
					expect.assertions(1);

					const newSocketSpy = jest
						.spyOn(provider as any, '_getNewWebSocket')
						.mockImplementation(() => {
							fakeWebSocketInterface.newWebSocket();
							return fakeWebSocketInterface.webSocket as WebSocket;
						});

					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						})
						.subscribe({ error: () => {} });

					// Wait for the socket to be initialize
					await fakeWebSocketInterface.readyForUse;

					expect(newSocketSpy).toHaveBeenNthCalledWith(
						1,
						'ws://localhost:8080/realtime',
						['graphql-ws', 'header-'],
					);
				});

				test('subscription waiting for onopen with http://localhost:8080 translates to wss', async () => {
					expect.assertions(1);

					const newSocketSpy = jest
						.spyOn(provider as any, '_getNewWebSocket')
						.mockImplementation(() => {
							fakeWebSocketInterface.newWebSocket();
							return fakeWebSocketInterface.webSocket as WebSocket;
						});

					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'http://localhost:8080',
						})
						.subscribe({ error: () => {} });

					// Wait for the socket to be initialize
					await fakeWebSocketInterface.readyForUse;

					expect(newSocketSpy).toHaveBeenNthCalledWith(
						1,
						'wss://localhost:8080/realtime',
						['graphql-ws', 'header-'],
					);
				});

				test('subscription waiting for onopen with https://testaccounturl123456789123.appsync-api.us-east-1.amazonaws.com/graphql" translates to wss', async () => {
					expect.assertions(1);

					const newSocketSpy = jest
						.spyOn(provider as any, '_getNewWebSocket')
						.mockImplementation(() => {
							fakeWebSocketInterface.newWebSocket();
							return fakeWebSocketInterface.webSocket as WebSocket;
						});

					provider
						.subscribe({
							appSyncGraphqlEndpoint:
								'https://testaccounturl123456789123.appsync-api.us-east-1.amazonaws.com/graphql',
						})
						.subscribe({ error: () => {} });

					// Wait for the socket to be initialize
					await fakeWebSocketInterface.readyForUse;

					expect(newSocketSpy).toHaveBeenNthCalledWith(
						1,
						'wss://testaccounturl123456789123.appsync-realtime-api.us-east-1.amazonaws.com/graphql',
						['graphql-ws', 'header-'],
					);
				});

				test('subscription generates expected auth token', async () => {
					expect.assertions(1);

					const newSocketSpy = jest
						.spyOn(provider as any, '_getNewWebSocket')
						.mockImplementation(() => {
							fakeWebSocketInterface.newWebSocket();
							return fakeWebSocketInterface.webSocket;
						});

					provider
						.subscribe({
							appSyncGraphqlEndpoint:
								'https://testaccounturl123456789123.appsync-api.us-east-1.amazonaws.com/graphql',
							// using custom auth instead of apiKey, because the latter inserts a timestamp header => expected value changes
							authenticationType: 'lambda',
							additionalHeaders: {
								Authorization: 'my-custom-auth-token',
							},
						})
						.subscribe({ error: () => {} });

					// Wait for the socket to be initialize
					await fakeWebSocketInterface.readyForUse;

					/* 
					Regular base64 encoding of auth header {"Authorization":"my-custom-auth-token","host":"testaccounturl123456789123.appsync-api.us-east-1.amazonaws.com"}
					Is: `eyJBdXRob3JpemF0aW9uIjoibXktY3VzdG9tLWF1dGgtdG9rZW4iLCJob3N0IjoidGVzdGFjY291bnR1cmwxMjM0NTY3ODkxMjMuYXBwc3luYy1hcGkudXMtZWFzdC0xLmFtYXpvbmF3cy5jb20ifQ==`
					(note `==` at the end of the string) 
					base64url encoding is expected to drop padding chars `=`
					*/

					expect(newSocketSpy).toHaveBeenNthCalledWith(
						1,
						'wss://testaccounturl123456789123.appsync-realtime-api.us-east-1.amazonaws.com/graphql',
						[
							'graphql-ws',
							'header-eyJBdXRob3JpemF0aW9uIjoibXktY3VzdG9tLWF1dGgtdG9rZW4iLCJob3N0IjoidGVzdGFjY291bnR1cmwxMjM0NTY3ODkxMjMuYXBwc3luYy1hcGkudXMtZWFzdC0xLmFtYXpvbmF3cy5jb20ifQ',
						],
					);
				});

				test('subscription generates expected auth token - custom domain', async () => {
					expect.assertions(1);

					const newSocketSpy = jest
						.spyOn(provider as any, '_getNewWebSocket')
						.mockImplementation(() => {
							fakeWebSocketInterface.newWebSocket();
							return fakeWebSocketInterface.webSocket;
						});

					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'https://unit-test.testurl.com',
							// using custom auth instead of apiKey, because the latter inserts a timestamp header => expected value changes
							authenticationType: 'lambda',
							additionalHeaders: {
								Authorization: 'my-custom-auth-token',
							},
						})
						.subscribe({ error: () => {} });

					// Wait for the socket to be initialize
					await fakeWebSocketInterface.readyForUse;

					expect(newSocketSpy).toHaveBeenNthCalledWith(
						1,
						'wss://unit-test.testurl.com/realtime',
						[
							'graphql-ws',
							'header-eyJBdXRob3JpemF0aW9uIjoibXktY3VzdG9tLWF1dGgtdG9rZW4iLCJob3N0IjoidW5pdC10ZXN0LnRlc3R1cmwuY29tIn0',
						],
					);
				});

				test('subscription fails when onerror triggered while waiting for onopen', async () => {
					expect.assertions(1);
					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						})
						.subscribe({ error: () => {} });
					await fakeWebSocketInterface?.readyForUse;
					await fakeWebSocketInterface?.triggerError();
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						'WebSocket connection error',
					);
				});

				test('subscription disrupted triggering reconnect when onclose triggered while waiting for onopen', async () => {
					expect.assertions(1);

					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						})
						.subscribe({ error: () => {} });

					await fakeWebSocketInterface?.readyForUse;
					await fakeWebSocketInterface?.triggerClose();

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisrupted,
					]);
					// Watching for raised exception to be caught and logged
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						expect.stringContaining('error on bound '),
						expect.objectContaining({
							message: expect.stringMatching('Connection handshake error'),
						}),
					);
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connecting,
					]);
				});

				test('subscription reconnects when onclose triggered while offline and waiting for onopen', async () => {
					expect.assertions(1);
					reachabilityObserver?.next?.({ online: false });

					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						})
						.subscribe({ error: () => {} });
					reachabilityObserver?.next?.({ online: false });
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connecting,
					]);
					await fakeWebSocketInterface?.readyForUse;

					await fakeWebSocketInterface?.triggerClose();

					// Wait until the socket is disrupted pending network
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisruptedPendingNetwork,
					]);

					reachabilityObserver?.next?.({ online: true });

					// Wait until the socket is disrupted
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisrupted,
					]);

					// Wait until we've started connecting the second time
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connecting,
					]);

					await fakeWebSocketInterface?.readyForUse;

					await fakeWebSocketInterface?.triggerOpen();

					fakeWebSocketInterface?.handShakeMessage({
						connectionTimeoutMs: 100,
					});

					await fakeWebSocketInterface?.startAckMessage();

					// Wait until the socket is automatically reconnected
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);

					expect(fakeWebSocketInterface?.observedConnectionStates).toEqual([
						CS.Disconnected,
						CS.Connecting,
						CS.ConnectionDisruptedPendingNetwork,
						CS.ConnectionDisrupted,
						CS.Connecting,
						CS.Connected,
					]);
				});

				test('subscription fails when onerror triggered while waiting for handshake', async () => {
					expect.assertions(1);
					await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;
						await fakeWebSocketInterface?.triggerOpen();
						await fakeWebSocketInterface?.triggerError();
					});
					// When the socket throws an error during handshake
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						'WebSocket error {"isTrusted":false}',
					);
				});

				test('subscription fails when onclose triggered while waiting for handshake', async () => {
					expect.assertions(1);

					await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;
						await fakeWebSocketInterface?.triggerOpen();
						await fakeWebSocketInterface?.triggerClose();
					});

					// When the socket is closed during handshake
					// Watching for raised exception to be caught and logged
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						expect.stringContaining('error on bound '),
						expect.objectContaining({
							message: expect.stringMatching('{"isTrusted":false}'),
						}),
					);
				});

				test('subscription observer is triggered when a connection is formed and a data message is received before connection ack', async () => {
					expect.assertions(1);

					const mockNext = jest.fn();
					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						// Succeed only when the first message comes through
						next: mockNext,
						// Closing a hot connection (for cleanup) makes it blow up the test stack
						error: () => {},
					});

					await fakeWebSocketInterface?.standardConnectionHandshake();

					await fakeWebSocketInterface?.sendDataMessage({
						type: MESSAGE_TYPES.DATA,
						payload: { data: {} },
					});

					expect(mockNext).toHaveBeenCalled();
				});

				test('subscription observer is triggered when a connection is formed and a data message is received after connection ack', async () => {
					expect.assertions(1);
					const mockNext = jest.fn();

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						// Succeed only when the first message comes through
						next: mockNext,
						// Closing a hot connection (for cleanup) makes it blow up the test stack
						error: () => {},
					});
					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.startAckMessage({
						connectionTimeoutMs: 100,
					});
					await fakeWebSocketInterface?.sendDataMessage({
						type: MESSAGE_TYPES.DATA,
						payload: { data: {} },
					});

					expect(mockNext).toHaveBeenCalled();
				});

				test('subscription observer is triggered when a connection is formed and a data message is received after connection ack and close triggered', async () => {
					expect.assertions(1);
					const mockNext = jest.fn();

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						// Succeed only when the first message comes through
						next: mockNext,
						// Closing a hot connection (for cleanup) makes it blow up the test stack
						error: () => {},
					});
					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.startAckMessage({
						connectionTimeoutMs: 100,
					});
					await fakeWebSocketInterface?.sendDataMessage({
						type: MESSAGE_TYPES.DATA,
						payload: { data: {} },
					});
					expect(mockNext).toHaveBeenCalled();
				});

				test('subscription observer error is triggered when a connection is formed the error is logged and reconnect is triggered', async () => {
					// Test for error message path message receipt has nothing to assert (only passes when error triggers error subscription method)
					expect.assertions(1);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						error: () => {},
					});

					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.sendDataMessage({
						type: MESSAGE_TYPES.GQL_ERROR,
						payload: { data: {} },
					});
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						'Connection failed: {"data":{}}',
					);
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connecting,
					]);
				});

				test('subscription observer error is triggered when a connection is formed and a non-retriable connection_error data message is received', async () => {
					expect.assertions(3);

					const socketCloseSpy = jest.spyOn(
						fakeWebSocketInterface.webSocket,
						'close',
					);
					fakeWebSocketInterface.webSocket.readyState = WebSocket.OPEN;

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						error: e => {
							expect(e.errors[0].message).toEqual(
								'Connection failed: Non-retriable Test',
							);
						},
					});

					await fakeWebSocketInterface?.readyForUse;
					await fakeWebSocketInterface?.triggerOpen();

					// Resolve the message delivery actions
					await Promise.resolve(
						fakeWebSocketInterface?.sendDataMessage({
							type: MESSAGE_TYPES.GQL_CONNECTION_ERROR,
							payload: {
								errors: [
									{
										errorType: 'Non-retriable Test',
										errorCode: 400, // Not found - non-retriable
									},
								],
							},
						}),
					);

					// Watching for raised exception to be caught and logged
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						expect.stringContaining('error on bound '),
						expect.objectContaining({
							message: expect.stringMatching('Non-retriable Test'),
						}),
					);

					await delay(1);

					expect(socketCloseSpy).toHaveBeenCalledWith(3001);
				});

				test('subscription observer error is triggered when a connection is formed', async () => {
					expect.assertions(1);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						error: x => {},
					});

					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.triggerError();
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						'Disconnect error: Connection closed',
					);
				});

				test('subscription observer error is not triggered when a connection is formed and a retriable connection_error data message is received', async () => {
					expect.assertions(2);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({
						error: x => {},
					});

					const openSocketAttempt = async () => {
						await fakeWebSocketInterface?.readyForUse;
						await fakeWebSocketInterface?.triggerOpen();

						// Resolve the message delivery actions
						await Promise.resolve(
							fakeWebSocketInterface?.sendDataMessage({
								type: MESSAGE_TYPES.GQL_CONNECTION_ERROR,
								payload: {
									errors: [
										{
											errorType: 'Retriable Test',
											errorCode: 408, // Request timed out - retriable
										},
									],
								},
							}),
						);
						await fakeWebSocketInterface?.resetWebsocket();
					};

					// Go through two connection attempts to excercise backoff and retriable raise
					await openSocketAttempt();
					await openSocketAttempt();

					// Watching for raised exception to be caught and logged
					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						expect.stringContaining('error on bound '),
						expect.objectContaining({
							message: expect.stringMatching('Retriable Test'),
						}),
					);

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisrupted,
					]);

					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						'Connection failed: Retriable Test',
					);
				});

				test('subscription observer error is triggered when a connection is formed and an ack data message is received then ka timeout prompts disconnect', async () => {
					expect.assertions(2);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({ error: () => {} });
					// Resolve the message delivery actions
					await replaceConstant(
						'DEFAULT_KEEP_ALIVE_ALERT_TIMEOUT',
						10,
						async () => {
							await fakeWebSocketInterface?.readyForUse;
							await fakeWebSocketInterface?.triggerOpen();
							await fakeWebSocketInterface?.handShakeMessage({
								connectionTimeoutMs: 100,
							});

							await fakeWebSocketInterface?.startAckMessage();

							await fakeWebSocketInterface?.keepAlive();

							await fakeWebSocketInterface?.waitUntilConnectionStateIn([
								CS.Connected,
							]);

							// Wait until the socket is automatically disconnected
							await fakeWebSocketInterface?.waitUntilConnectionStateIn([
								CS.ConnectionDisrupted,
							]);
						},
					);

					expect(fakeWebSocketInterface?.observedConnectionStates).toContain(
						CS.ConnectedPendingKeepAlive,
					);

					expect(loggerSpy).toHaveBeenCalledWith(
						'DEBUG',
						'Disconnect error: Timeout disconnect',
					);
				});

				test('subscription observer ka is cleared if data is received', async () => {
					expect.assertions(1);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({ error: () => {} });
					// Resolve the message delivery actions
					await replaceConstant(
						'DEFAULT_KEEP_ALIVE_ALERT_TIMEOUT',
						5,
						async () => {
							await fakeWebSocketInterface?.readyForUse;
							await fakeWebSocketInterface?.triggerOpen();
							await fakeWebSocketInterface?.handShakeMessage({
								connectionTimeoutMs: 100,
							});

							await fakeWebSocketInterface?.startAckMessage();

							await fakeWebSocketInterface?.keepAlive();

							await fakeWebSocketInterface?.waitUntilConnectionStateIn([
								CS.ConnectedPendingKeepAlive,
							]);
						},
					);

					// Send message
					await fakeWebSocketInterface?.sendDataMessage({
						type: MESSAGE_TYPES.DATA,
						payload: { data: {} },
					});

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);

					expect(fakeWebSocketInterface?.observedConnectionStates).toEqual([
						CS.Disconnected,
						CS.Connecting,
						CS.Connected,
						CS.ConnectedPendingKeepAlive,
						CS.Connected,
					]);
				});

				test('subscription connection disruption triggers automatic reconnection', async () => {
					expect.assertions(1);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({ error: () => {} });
					// Resolve the message delivery actions

					await fakeWebSocketInterface?.readyForUse;
					await fakeWebSocketInterface?.triggerOpen();
					await fakeWebSocketInterface?.handShakeMessage({
						connectionTimeoutMs: 100,
					});
					await fakeWebSocketInterface?.startAckMessage();
					await fakeWebSocketInterface.keepAlive();

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);

					// Wait until the socket is automatically disconnected
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisrupted,
					]);

					await fakeWebSocketInterface?.triggerOpen();

					await fakeWebSocketInterface?.handShakeMessage({
						connectionTimeoutMs: 100,
					});
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connecting,
					]);
					fakeWebSocketInterface?.startAckMessage();
					await fakeWebSocketInterface.keepAlive();

					// Wait until the socket is automatically reconnected
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);

					expect(fakeWebSocketInterface?.observedConnectionStates).toEqual([
						CS.Disconnected,
						CS.Connecting,
						CS.Connected,
						CS.ConnectionDisrupted,
						CS.Connecting,
						CS.Connected,
					]);
				});

				test('subscription connection disruption by network outage triggers automatic reconnection once network recovers', async () => {
					expect.assertions(1);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					observer.subscribe({ error: () => {} });
					// Resolve the message delivery actions

					await fakeWebSocketInterface?.readyForUse;
					await fakeWebSocketInterface?.triggerOpen();
					await fakeWebSocketInterface?.handShakeMessage({
						connectionTimeoutMs: 100,
					});

					await fakeWebSocketInterface?.startAckMessage();
					await fakeWebSocketInterface.keepAlive();

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);

					reachabilityObserver?.next?.({ online: false });

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectedPendingNetwork,
					]);

					fakeWebSocketInterface?.closeInterface();

					// Wait until the socket is automatically disconnected
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisruptedPendingNetwork,
					]);

					reachabilityObserver?.next?.({ online: true });

					// Wait until the socket is automatically disconnected
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.ConnectionDisrupted,
					]);

					await fakeWebSocketInterface?.triggerOpen();
					await fakeWebSocketInterface?.handShakeMessage();

					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connecting,
					]);

					await fakeWebSocketInterface?.startAckMessage();

					// Wait until the socket is automatically reconnected
					await fakeWebSocketInterface?.waitUntilConnectionStateIn([
						CS.Connected,
					]);

					expect(fakeWebSocketInterface?.observedConnectionStates).toEqual([
						CS.Disconnected,
						CS.Connecting,
						CS.Connected,
						CS.ConnectedPendingNetwork,
						CS.ConnectionDisruptedPendingNetwork,
						CS.ConnectionDisrupted,
						CS.Connecting,
						CS.Connected,
					]);
				});

				test('socket is closed when subscription is closed', async () => {
					expect.assertions(1);

					const observer = provider.subscribe({
						appSyncGraphqlEndpoint: 'ws://localhost:8080',
					});

					const subscription = observer.subscribe({ error: () => {} });

					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.sendDataMessage({
						type: MESSAGE_TYPES.DATA,
						payload: { data: {} },
					});
					await subscription.unsubscribe();
					await fakeWebSocketInterface?.triggerClose();

					expect(fakeWebSocketInterface.hasClosed).resolves.toBeUndefined();
				});

				test('unsubscription message should be sent even if unsubscribe immediately', async () => {
					expect.assertions(1);

					const sendUnsubscriptionMessageSpy = jest
						.spyOn(provider as any, '_sendUnsubscriptionMessage');

					provider
						.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						})
						.subscribe({ error: () => {} })
						.unsubscribe();

					await fakeWebSocketInterface?.standardConnectionHandshake();
					await fakeWebSocketInterface?.startAckMessage();

					expect(sendUnsubscriptionMessageSpy).toHaveBeenNthCalledWith(
						1,
						fakeWebSocketInterface?.webSocket.subscriptionId,
					);
				});

				describe('connection retry after a connection init timeout', () => {
					// Allow exactly one retry: attempt 1 backs off 200-300 ms, attempt 2 would back off 400+ ms
					const retryMaxDelayMs = 300;

					let newWebSocketSpy: jest.SpyInstance;

					beforeEach(() => {
						newWebSocketSpy = jest.spyOn(
							fakeWebSocketInterface,
							'newWebSocket',
						);
					});

					const waitForSocketCount = async (count: number) => {
						// Fail fast with a clear message instead of hanging until the Jest timeout
						const deadline = Date.now() + retryMaxDelayMs + 500;
						while (newWebSocketSpy.mock.calls.length < count) {
							if (Date.now() > deadline) {
								throw new Error(
									`Expected ${count} WebSocket(s) to be opened, but saw ${newWebSocketSpy.mock.calls.length}`,
								);
							}
							await delay(5);
						}
					};

					const subscribeAndTimeOutFirstAttempt = async () => {
						const observer = provider.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						});
						observer.subscribe({ error: () => {} });

						// The first socket opens but never receives a connection_ack
						await fakeWebSocketInterface.readyForUse;
						await fakeWebSocketInterface.triggerOpen();
						await fakeWebSocketInterface.waitUntilConnectionStateIn([
							CS.Disconnected,
						]);

						// The retry opens a new socket
						await waitForSocketCount(2);
					};

					const completeHandshake = async () => {
						await fakeWebSocketInterface.triggerOpen();
						await fakeWebSocketInterface.handShakeMessage();
						await fakeWebSocketInterface.startAckMessage();
						await fakeWebSocketInterface.keepAlive();
						await fakeWebSocketInterface.waitUntilConnectionStateIn([
							CS.Connected,
							CS.ConnectedPendingDisconnect,
						]);
					};

					test('reports Connected when the retry succeeds', async () => {
						await replaceConstant('MAX_DELAY_MS', retryMaxDelayMs, async () => {
							await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
								await subscribeAndTimeOutFirstAttempt();
								await completeHandshake();

								expect(
									fakeWebSocketInterface.hubConnectionListener
										.currentConnectionState,
								).toBe(CS.Connected);
								expect(fakeWebSocketInterface.observedConnectionStates).toEqual(
									[
										CS.Disconnected,
										CS.Connecting,
										CS.Disconnected,
										CS.Connecting,
										CS.Connected,
									],
								);
							});
						});
					});

					test('reconnects when the retried socket is later closed by the server', async () => {
						await replaceConstant('MAX_DELAY_MS', retryMaxDelayMs, async () => {
							await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
								await subscribeAndTimeOutFirstAttempt();
								await completeHandshake();

								await fakeWebSocketInterface.triggerClose();
								expect(
									fakeWebSocketInterface.hubConnectionListener
										.currentConnectionState,
								).toBe(CS.ConnectionDisrupted);

								// The reconnect opens a third socket and recovers
								await waitForSocketCount(3);
								await completeHandshake();
								expect(
									fakeWebSocketInterface.hubConnectionListener
										.currentConnectionState,
								).toBe(CS.Connected);
							});
						});
					});

					test('reports Disconnected when every attempt times out', async () => {
						await replaceConstant('MAX_DELAY_MS', retryMaxDelayMs, async () => {
							await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
								await subscribeAndTimeOutFirstAttempt();

								// The retry socket opens but never receives a connection_ack either
								await fakeWebSocketInterface.triggerOpen();
								// Outlast the connection init timeout and any further backoff
								await delay(retryMaxDelayMs + 50);

								expect(newWebSocketSpy).toHaveBeenCalledTimes(2);
								expect(
									fakeWebSocketInterface.hubConnectionListener
										.currentConnectionState,
								).toBe(CS.Disconnected);
								expect(fakeWebSocketInterface.observedConnectionStates).toEqual(
									[
										CS.Disconnected,
										CS.Connecting,
										CS.Disconnected,
										CS.Connecting,
										CS.Disconnected,
									],
								);
							});
						});
					});

					test('reports ConnectionDisrupted when every attempt closes before opening', async () => {
						await replaceConstant('MAX_DELAY_MS', retryMaxDelayMs, async () => {
							const observer = provider.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
							});
							observer.subscribe({ error: () => {} });

							// Each socket is closed by the server before it opens. This
							// path records CLOSED, not CONNECTION_FAILED, so the intent
							// to connect is kept and the reconnect monitor stays armed.
							await fakeWebSocketInterface.readyForUse;
							await fakeWebSocketInterface.triggerClose();
							await waitForSocketCount(2);
							await fakeWebSocketInterface.triggerClose();
							// Outlast any further backoff
							await delay(retryMaxDelayMs + 50);

							expect(newWebSocketSpy).toHaveBeenCalledTimes(2);
							expect(
								fakeWebSocketInterface.hubConnectionListener
									.currentConnectionState,
							).toBe(CS.ConnectionDisrupted);
							expect(fakeWebSocketInterface.observedConnectionStates).toEqual([
								CS.Disconnected,
								CS.Connecting,
								CS.ConnectionDisrupted,
								CS.Connecting,
								CS.ConnectionDisrupted,
							]);
						});
					});
				});

				test('failure to ack before timeout', async () => {
					expect.assertions(1);

					await replaceConstant('START_ACK_TIMEOUT', 30, async () => {
						const observer = provider.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						});

						observer.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.standardConnectionHandshake();

						// Wait until the socket is automatically disconnected
						await fakeWebSocketInterface?.waitForConnectionState([
							CS.ConnectionDisrupted,
						]);

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'timeoutStartSubscription',
							expect.anything(),
						);
					});
				});

				test('connection init timeout met', async () => {
					expect.assertions(2);
					await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
						const observer = provider.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						});

						observer.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;
						Promise.resolve();
						await fakeWebSocketInterface?.triggerOpen();
						Promise.resolve();
						await fakeWebSocketInterface?.handShakeMessage();

						// Wait no less than 20 ms
						await delay(20);

						// Wait until the socket is automatically disconnected
						await expect(
							fakeWebSocketInterface?.hubConnectionListener
								?.currentConnectionState,
						).toBe(CS.Connecting);

						// Watching for raised exception to be caught and logged
						expect(loggerSpy).not.toHaveBeenCalledWith(
							'DEBUG',
							expect.stringContaining('error on bound '),
							expect.objectContaining({
								message: expect.stringMatching(
									'Connection timeout: ack from AWSAppSyncRealTime was not received after',
								),
							}),
						);
					});
				});

				test('connection init timeout missed', async () => {
					expect.assertions(1);

					await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
						const observer = provider.subscribe({
							appSyncGraphqlEndpoint: 'ws://localhost:8080',
						});

						observer.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;
						Promise.resolve();
						await fakeWebSocketInterface?.triggerOpen();

						// Wait no less than 20 ms
						await delay(20);

						// Wait until the socket is automatically disconnected
						await fakeWebSocketInterface?.waitUntilConnectionStateIn([
							CS.Disconnected,
						]);

						// Watching for raised exception to be caught and logged
						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							expect.stringContaining('error on bound '),
							expect.objectContaining({
								message: expect.stringMatching(
									'Connection timeout: ack from AWSAppSyncRealTime was not received after',
								),
							}),
						);
					});
				});

				describe('a handshake that fails before the retry', () => {
					// Each call opens a new fake socket, so the test can tell socket A from socket B
					const newSocketEachCall = () => {
						let calls = 0;
						jest
							.spyOn(provider as any, '_getNewWebSocket')
							.mockImplementation(() => {
								if (calls++ > 0) {
									fakeWebSocketInterface.resetWebsocket();
								}
								fakeWebSocketInterface.newWebSocket();

								return fakeWebSocketInterface.webSocket as WebSocket;
							});
					};

					const nextSocket = async (previous: WebSocket) => {
						// Fail fast with a clear message when no retry opens a new socket
						const deadline = Date.now() + 2000;
						while (fakeWebSocketInterface.webSocket === previous) {
							if (Date.now() > deadline) {
								throw new Error('Expected the retry to open a new WebSocket');
							}
							await delay(10);
						}
						await fakeWebSocketInterface.readyForUse;

						return fakeWebSocketInterface.webSocket;
					};

					const openSocket = async () => {
						await fakeWebSocketInterface.triggerOpen();
						fakeWebSocketInterface.webSocket.readyState = WebSocket.OPEN;
					};

					const ack = () =>
						new MessageEvent(MESSAGE_TYPES.GQL_CONNECTION_ACK, {
							data: JSON.stringify({
								type: MESSAGE_TYPES.GQL_CONNECTION_ACK,
								payload: { connectionTimeoutMs: 100_000 },
							}),
						});

					// The retry opens socket B, and socket B acks and starts the subscription
					const connectB = async (socketA: WebSocket) => {
						const socketB = await nextSocket(socketA);
						await openSocket();
						expect((provider as any).awsRealTimeSocket).toBe(socketB);

						await fakeWebSocketInterface.handShakeMessage();
						await fakeWebSocketInterface.startAckMessage();
						// The test waits for the keep-alive of socket B, not for a hub state: after an
						// ack timeout, the state of a retry that connects is ConnectedPendingDisconnect
						while (!(provider as any).keepAliveHeartbeatIntervalId) {
							await delay(5);
						}
					};

					// Socket B connects, then the test sends a late close and a late ack on
					// socket A through the handlers that A has now
					const connectBThenTouchA = async (socketA: WebSocket) => {
						await connectB(socketA);

						const keepAliveId = (provider as any).keepAliveHeartbeatIntervalId;
						expect(keepAliveId).toBeDefined();
						const states =
							fakeWebSocketInterface.observedConnectionStates.length;
						const registerSpy = jest.spyOn(
							provider as any,
							'_registerWebsocketHandlers',
						);

						socketA.onclose?.(new CloseEvent('close', {}));
						socketA.onmessage?.(ack());
						await delay(40);

						expect((provider as any).keepAliveHeartbeatIntervalId).toBe(
							keepAliveId,
						);
						expect(registerSpy).not.toHaveBeenCalled();
						expect(fakeWebSocketInterface.observedConnectionStates.length).toBe(
							states,
						);
						registerSpy.mockRestore();
					};

					test('a late close or ack of a socket whose ack timed out does not reach the retry socket', async () => {
						newSocketEachCall();

						await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
							await replaceConstant('MAX_DELAY_MS', 5000, async () => {
								const observer = provider.subscribe({
									appSyncGraphqlEndpoint: 'ws://localhost:8080',
								});
								observer.subscribe({ error: () => {} });

								await fakeWebSocketInterface.readyForUse;
								const socketA = fakeWebSocketInterface.webSocket;
								const closeA = jest.spyOn(socketA, 'close');
								await openSocket();

								// Wait past the ack timeout of socket A
								await delay(40);

								expect(closeA).toHaveBeenCalledTimes(1);
								expect(closeA).toHaveBeenCalledWith(3001);
								expect((provider as any).awsRealTimeSocket).toBeUndefined();

								await connectBThenTouchA(socketA);
							});
						});
					});

					test('a late close of a socket that got a retryable connection_error does not reach the retry socket, and its ack timer does not fire', async () => {
						newSocketEachCall();

						// The ack timeout is longer than the retry delay, as in production, so the
						// retry socket connects before the ack timer of the first socket is due
						await replaceConstant('CONNECTION_INIT_TIMEOUT', 1000, async () => {
							await replaceConstant('MAX_DELAY_MS', 5000, async () => {
								const observer = provider.subscribe({
									appSyncGraphqlEndpoint: 'ws://localhost:8080',
								});
								observer.subscribe({ error: () => {} });

								await fakeWebSocketInterface.readyForUse;
								const socketA = fakeWebSocketInterface.webSocket;
								await openSocket();
								const recordSpy = jest.spyOn(
									(provider as any).connectionStateMonitor,
									'record',
								);
								await fakeWebSocketInterface.sendMessage(
									new MessageEvent(MESSAGE_TYPES.GQL_CONNECTION_ERROR, {
										data: JSON.stringify({
											type: MESSAGE_TYPES.GQL_CONNECTION_ERROR,
											payload: {
												errors: [
													{ errorType: 'InternalFailure', errorCode: 500 },
												],
											},
										}),
									}),
								);

								await connectBThenTouchA(socketA);
								const keepAliveId = (provider as any)
									.keepAliveHeartbeatIntervalId;

								// Wait past the time when the ack timer of socket A was due
								await delay(1100);

								expect(recordSpy).not.toHaveBeenCalledWith(
									CONNECTION_CHANGE.CONNECTION_FAILED,
								);
								expect((provider as any).keepAliveHeartbeatIntervalId).toBe(
									keepAliveId,
								);
								expect(
									fakeWebSocketInterface.observedConnectionStates,
								).not.toContain(CS.ConnectedPendingDisconnect);
								recordSpy.mockRestore();
							});
						});
					}, 10_000);

					test('the ack timer of a socket that closed before its ack does not fire after the retry socket connects', async () => {
						newSocketEachCall();

						// The ack timeout is longer than the retry delay, as in production, so the
						// retry socket connects before the ack timer of the first socket is due
						await replaceConstant('CONNECTION_INIT_TIMEOUT', 1000, async () => {
							await replaceConstant('MAX_DELAY_MS', 5000, async () => {
								const observer = provider.subscribe({
									appSyncGraphqlEndpoint: 'ws://localhost:8080',
								});
								observer.subscribe({ error: () => {} });

								await fakeWebSocketInterface.readyForUse;
								const socketA = fakeWebSocketInterface.webSocket;
								await openSocket();
								const recordSpy = jest.spyOn(
									(provider as any).connectionStateMonitor,
									'record',
								);

								// The server or a proxy closes socket A before its ack
								socketA.onclose?.(new CloseEvent('close', {}));

								await connectB(socketA);
								const keepAliveId = (provider as any)
									.keepAliveHeartbeatIntervalId;
								expect(
									fakeWebSocketInterface.hubConnectionListener
										.currentConnectionState,
								).toBe(CS.Connected);

								// Wait past the time when the ack timer of socket A was due
								await delay(1100);

								expect(recordSpy).not.toHaveBeenCalledWith(
									CONNECTION_CHANGE.CONNECTION_FAILED,
								);
								expect((provider as any).keepAliveHeartbeatIntervalId).toBe(
									keepAliveId,
								);
								expect(
									fakeWebSocketInterface.hubConnectionListener
										.currentConnectionState,
								).toBe(CS.Connected);
								recordSpy.mockRestore();
							});
						});
					}, 10_000);

					test('the retry opens a new socket when the close of a socket whose ack timed out throws', async () => {
						newSocketEachCall();

						await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
							await replaceConstant('MAX_DELAY_MS', 5000, async () => {
								const observer = provider.subscribe({
									appSyncGraphqlEndpoint: 'ws://localhost:8080',
								});
								observer.subscribe({ error: () => {} });

								await fakeWebSocketInterface.readyForUse;
								const socketA = fakeWebSocketInterface.webSocket;
								// A WebSocket polyfill, or a socket in an unexpected state, throws on close
								const closeA = jest
									.spyOn(socketA, 'close')
									.mockImplementationOnce(() => {
										throw new Error('close failed');
									});
								await openSocket();

								// Wait past the ack timeout of socket A
								await delay(40);

								expect(closeA).toHaveBeenCalledWith(3001);
								expect((provider as any).awsRealTimeSocket).toBeUndefined();

								await connectBThenTouchA(socketA);
							});
						});
					});

					test('close() during the handshake resolves when the ack times out before the close event', async () => {
						await replaceConstant('CONNECTION_INIT_TIMEOUT', 20, async () => {
							const observer = provider.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
							});
							observer.subscribe({ error: () => {} });

							await fakeWebSocketInterface.readyForUse;
							const socket = fakeWebSocketInterface.webSocket;
							await openSocket();

							// The socket goes to CLOSING, and its close event comes later
							jest.spyOn(socket, 'close').mockImplementation(() => {
								socket.readyState = WebSocket.CLOSING;
							});
							let closed = false;
							const closing = provider.close().then(() => {
								closed = true;
							});

							// The ack timer fires while the close is pending
							await delay(40);
							expect(closed).toBe(false);

							socket.onclose?.(new CloseEvent('close', {}));
							await closing;

							expect(closed).toBe(true);
							expect((provider as any).awsRealTimeSocket).toBeUndefined();
						});
					});
				});

				describe('constructed against the different auth interfaces', () => {
					test('authenticating with API_KEY', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'apiKey',
								apiKey: 'test',
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "apiKey"',
						);
					});

					test('authenticating with AWS_IAM', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'iam',
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "iam"',
						);
					});

					test('authenticating with OPENID_CONNECT', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'oidc',
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "oidc"',
						);
					});

					test('authenticating with OPENID_CONNECT from cached token', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'oidc',
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;
						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "oidc"',
						);
					});

					test('authenticating with AWS_LAMBDA/custom', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'none',
								additionalHeaders: {
									Authorization: 'test',
								},
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "none"',
						);
					});

					test('authenticating with userPool / custom library options token', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'userPool',
								/**
								 * When Amplify is configured with a `header` function
								 * that returns an `Authorization` token, the GraphQL
								 * API will pass this function as the `libraryConfigHeaders`
								 * option to the AWSAppSyncRealTimeProvider's `subscribe`
								 * function.
								 */
								libraryConfigHeaders: async () => ({
									Authorization: 'test',
								}),
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "userPool"',
						);
					});

					test('authenticating with AWS_LAMBDA/custom w/ custom header function', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'none',
								additionalHeaders: async () => ({
									Authorization: 'test',
								}),
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toBeCalledWith(
							'DEBUG',
							'Authenticating with "none"',
						);
					});

					test('authenticating with AWS_LAMBDA/custom w/ custom header function that accepts request options', async () => {
						expect.assertions(3);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'none',
								additionalHeaders: async requestOptions => {
									expect(requestOptions).toEqual(
										expect.objectContaining({
											queryString: '',
											url: 'ws://localhost:8080',
										}),
									);
									return { Authorization: 'test' };
								},
							})
							.subscribe({ error: () => {} });

						await fakeWebSocketInterface?.readyForUse;

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'Authenticating with "none"',
						);
					});

					test('authenticating with AWS_LAMBDA/custom without Authorization', async () => {
						expect.assertions(1);

						provider
							.subscribe({
								appSyncGraphqlEndpoint: 'ws://localhost:8080',
								authenticationType: 'none',
								additionalHeaders: {
									Authorization: '',
								},
							})
							.subscribe({ error: () => {} });

						// TODO Find a better way to give the catch stack time to resolve
						await delay(10);

						expect(loggerSpy).toHaveBeenCalledWith(
							'DEBUG',
							'AppSync Realtime subscription init error: Error: No auth token specified',
						);
					});
				});
			});
		});
	});

	describe('ctx propagation', () => {
		let fakeWebSocketInterface: FakeWebSocketInterface;
		let provider: AWSAppSyncRealTimeProvider;
		let authSpy: jest.SpyInstance;

		beforeEach(() => {
			fakeWebSocketInterface = new FakeWebSocketInterface();
			provider = new AWSAppSyncRealTimeProvider();

			jest.spyOn(provider as any, '_getNewWebSocket').mockImplementation(() => {
				fakeWebSocketInterface.newWebSocket();
				return fakeWebSocketInterface.webSocket as WebSocket;
			});

			authSpy = jest.spyOn(authHeadersModule, 'awsRealTimeHeaderBasedAuth');
		});

		afterEach(async () => {
			provider?.close();
			await fakeWebSocketInterface?.closeInterface();
			fakeWebSocketInterface?.teardown();
			authSpy.mockRestore();
		});

		test('when ctx is supplied to subscribe, awsRealTimeHeaderBasedAuth uses that ctx (not the global one)', async () => {
			const mockSession = {
				tokens: { accessToken: { toString: () => 'per-request-token' } },
				credentials: {
					accessKeyId: 'per-request-key',
					secretAccessKey: 'per-request-secret',
				},
			};
			const explicitCtx = createMockAmplifyContext(
				{},
				{ fetchAuthSession: jest.fn().mockResolvedValue(mockSession) },
			);

			provider
				.subscribe({
					appSyncGraphqlEndpoint: 'ws://localhost:8080',
					authenticationType: 'apiKey',
					apiKey: 'da2-test',
					region: 'us-east-1',
					ctx: explicitCtx,
				})
				.subscribe({ error: () => {} });

			await fakeWebSocketInterface?.readyForUse;
			await fakeWebSocketInterface?.triggerOpen();
			await fakeWebSocketInterface?.sendDataMessage({
				type: MESSAGE_TYPES.GQL_CONNECTION_ACK,
			});

			// awsRealTimeHeaderBasedAuth is called:
			// 1) for the connection handshake (in _initializeWebSocketConnection)
			// 2) for the subscription payload (in _prepareSubscriptionPayload)
			// Both should receive the explicit ctx
			expect(authSpy).toHaveBeenCalled();
			for (const call of authSpy.mock.calls) {
				expect(call[1]).toBe(explicitCtx);
			}
		});

		test('when ctx is undefined, awsRealTimeHeaderBasedAuth falls back to global context', async () => {
			provider
				.subscribe({
					appSyncGraphqlEndpoint: 'ws://localhost:8080',
					authenticationType: 'apiKey',
					apiKey: 'da2-test',
					region: 'us-east-1',
				})
				.subscribe({ error: () => {} });

			await fakeWebSocketInterface?.readyForUse;
			await fakeWebSocketInterface?.triggerOpen();
			await fakeWebSocketInterface?.sendDataMessage({
				type: MESSAGE_TYPES.GQL_CONNECTION_ACK,
			});

			expect(authSpy).toHaveBeenCalled();
			for (const call of authSpy.mock.calls) {
				// ctx should be undefined — authHeaders.ts falls back to getGlobalContext()
				expect(call[1]).toBeUndefined();
			}
		});
	});
});
