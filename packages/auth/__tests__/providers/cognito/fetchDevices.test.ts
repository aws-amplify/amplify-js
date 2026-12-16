// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { decodeJWT } from '@aws-amplify/core/internals/utils';
import {
	createMockAmplifyContext,
	withTokens,
} from '@aws-amplify/core/internals/testing';

import { AuthError } from '../../../src/errors/AuthError';
import { fetchDevices } from '../../../src/providers/cognito';
import { ListDevicesException } from '../../../src/providers/cognito/types/errors';
import { createListDevicesClient } from '../../../src/foundation/factories/serviceClients/cognitoIdentityProvider';
import { createCognitoUserPoolEndpointResolver } from '../../../src/providers/cognito/factories';

import { getMockError, mockAccessToken } from './testUtils/data';

jest.mock(
	'../../../src/foundation/factories/serviceClients/cognitoIdentityProvider',
);
jest.mock('../../../src/providers/cognito/factories');

describe('fetchDevices', () => {
	const dateEpoch = 1.696296885807e9;
	const date = new Date(dateEpoch * 1000);
	const clientResponseDevice = {
		DeviceAttributes: [
			{ Name: 'attributeName', Value: 'attributeValue' },
			{ Name: 'device_name', Value: 'deviceNameValue' },
		],
		DeviceCreateDate: dateEpoch,
		DeviceKey: 'DeviceKey',
		DeviceLastAuthenticatedDate: dateEpoch,
		DeviceLastModifiedDate: dateEpoch,
	};
	const apiOutputDevice = {
		id: 'DeviceKey',
		name: 'deviceNameValue',
		attributes: {
			attributeName: 'attributeValue',
			// eslint-disable-next-line camelcase
			device_name: 'deviceNameValue',
		},
		createDate: date,
		lastModifiedDate: date,
		lastAuthenticatedDate: date,
	};
	const mockListDevices = jest.fn();
	const mockCreateListDevicesClient = jest.mocked(createListDevicesClient);
	const mockCreateCognitoUserPoolEndpointResolver = jest.mocked(
		createCognitoUserPoolEndpointResolver,
	);

	const mockCtx = createMockAmplifyContext({
		Auth: {
			Cognito: {
				userPoolClientId: '111111-aaaaa-42d8-891d-ee81a1549398',
				userPoolId: 'us-west-2_zzzzz',
				identityPoolId: 'us-west-2:xxxxxx',
			},
		},
	});

	beforeAll(() => {
		withTokens(mockCtx, decodeJWT(mockAccessToken));
	});

	beforeEach(() => {
		mockListDevices.mockResolvedValue({
			Devices: [clientResponseDevice],
			$metadata: {},
		});
		mockCreateListDevicesClient.mockReturnValueOnce(mockListDevices);
	});

	afterEach(() => {
		mockListDevices.mockReset();
		mockCtx.fetchAuthSession.mockClear();
		mockCreateListDevicesClient.mockClear();
	});

	it('should fetch devices and parse client response correctly', async () => {
		const {
			id,
			name,
			attributes,
			createDate,
			lastAuthenticatedDate,
			lastModifiedDate,
		} = (await fetchDevices(mockCtx))[0];
		expect(id).toEqual(apiOutputDevice.id);
		expect(name).toEqual(apiOutputDevice.name);
		expect(attributes).toEqual(apiOutputDevice.attributes);
		expect(createDate).toEqual(apiOutputDevice.createDate);
		expect(lastAuthenticatedDate).toEqual(
			apiOutputDevice.lastAuthenticatedDate,
		);
		expect(lastModifiedDate).toEqual(apiOutputDevice.lastModifiedDate);

		expect(mockListDevices).toHaveBeenCalledWith(
			expect.objectContaining({ region: 'us-west-2' }),
			expect.objectContaining({
				AccessToken: mockAccessToken,
				Limit: 60,
			}),
		);
		expect(mockListDevices).toHaveBeenCalledTimes(1);
	});

	it('should read every page when a page is empty but carries a pagination token', async () => {
		mockListDevices
			.mockResolvedValueOnce({
				Devices: [],
				PaginationToken: 'page-2',
				$metadata: {},
			})
			.mockResolvedValueOnce({
				Devices: [clientResponseDevice],
				$metadata: {},
			});

		const devices = await fetchDevices(mockCtx);

		expect(devices.map(({ id }) => id)).toEqual([apiOutputDevice.id]);
		expect(mockListDevices).toHaveBeenCalledTimes(2);
		expect(mockListDevices).toHaveBeenNthCalledWith(
			1,
			expect.anything(),
			expect.objectContaining({ PaginationToken: undefined }),
		);
		expect(mockListDevices).toHaveBeenNthCalledWith(
			2,
			expect.anything(),
			expect.objectContaining({
				AccessToken: mockAccessToken,
				Limit: 60,
				PaginationToken: 'page-2',
			}),
		);
	});

	it('should return a device listed on two pages once', async () => {
		const otherDevice = { ...clientResponseDevice, DeviceKey: 'OtherKey' };
		mockListDevices
			.mockResolvedValueOnce({
				Devices: [clientResponseDevice],
				PaginationToken: 'page-2',
				$metadata: {},
			})
			.mockResolvedValueOnce({
				Devices: [clientResponseDevice, otherDevice],
				$metadata: {},
			});

		const devices = await fetchDevices(mockCtx);

		expect(devices.map(({ id }) => id)).toEqual(['DeviceKey', 'OtherKey']);
	});

	it('should stop when the service returns a pagination token it already returned', async () => {
		const otherDevice = { ...clientResponseDevice, DeviceKey: 'OtherKey' };
		mockListDevices
			.mockResolvedValueOnce({
				Devices: [clientResponseDevice],
				PaginationToken: 'page-2',
				$metadata: {},
			})
			.mockResolvedValue({
				Devices: [otherDevice],
				PaginationToken: 'page-2',
				$metadata: {},
			});

		const devices = await fetchDevices(mockCtx);

		expect(devices.map(({ id }) => id)).toEqual(['DeviceKey', 'OtherKey']);
		expect(mockListDevices).toHaveBeenCalledTimes(2);
	});

	it('invokes mockCreateCognitoUserPoolEndpointResolver with expected endpointOverride', async () => {
		const expectedUserPoolEndpoint = 'https://my-custom-endpoint.com';
		const customCtx = createMockAmplifyContext({
			Auth: {
				Cognito: {
					userPoolClientId: '111111-aaaaa-42d8-891d-ee81a1549398',
					userPoolId: 'us-west-2_zzzzz',
					identityPoolId: 'us-west-2:xxxxxx',
					userPoolEndpoint: expectedUserPoolEndpoint,
				},
			},
		});
		withTokens(customCtx, decodeJWT(mockAccessToken));

		await fetchDevices(customCtx);

		expect(mockCreateCognitoUserPoolEndpointResolver).toHaveBeenCalledWith({
			endpointOverride: expectedUserPoolEndpoint,
		});
	});

	it('should throw an error when service returns an error response', async () => {
		expect.assertions(2);
		mockListDevices.mockImplementation(() => {
			throw getMockError(ListDevicesException.InvalidParameterException);
		});
		try {
			await fetchDevices(mockCtx);
		} catch (error: any) {
			expect(error).toBeInstanceOf(AuthError);
			expect(error.name).toBe(ListDevicesException.InvalidParameterException);
		}
	});
});
