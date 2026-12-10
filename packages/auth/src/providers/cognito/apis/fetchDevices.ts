// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { AmplifyContext } from '@aws-amplify/core';
import {
	AuthAction,
	assertTokenProviderConfig,
	resolveCtxArgs,
} from '@aws-amplify/core/internals/utils';

import { AWSAuthDevice, FetchDevicesOutput } from '../types';
import { DeviceType } from '../../../foundation/factories/serviceClients/cognitoIdentityProvider/types';
import { assertAuthTokens } from '../utils/types';
import { getRegionFromUserPoolId } from '../../../foundation/parsers';
import { rememberDevice } from '..';
import { getAuthUserAgentValue } from '../../../utils';
import { createListDevicesClient } from '../../../foundation/factories/serviceClients/cognitoIdentityProvider';
import { createCognitoUserPoolEndpointResolver } from '../factories';

// Cognito Documentation for max device
// https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_ListDevices.html#API_ListDevices_RequestSyntax
const MAX_DEVICES = 60;
export async function fetchDevices(
	ctx: AmplifyContext,
): Promise<FetchDevicesOutput>;

/**
 * Fetches devices that have been remembered using {@link rememberDevice}
 * for the currently authenticated user.
 *
 * @returns FetchDevicesOutput
 * @throws {@link ListDevicesException}
 * @throws AuthTokenConfigException - Thrown when the token provider config is invalid.
 */
export async function fetchDevices(): Promise<FetchDevicesOutput>;
export async function fetchDevices(
	...args: any[]
): Promise<FetchDevicesOutput> {
	const [ctx] = resolveCtxArgs<[]>(args);
	const authConfig = ctx.resourcesConfig.Auth?.Cognito;
	assertTokenProviderConfig(authConfig);
	const { userPoolEndpoint, userPoolId } = authConfig;
	const { tokens } = await ctx.fetchAuthSession();
	assertAuthTokens(tokens);
	const listDevices = createListDevicesClient({
		endpointResolver: createCognitoUserPoolEndpointResolver({
			endpointOverride: userPoolEndpoint,
		}),
	});
	// ListDevices pages through every device record of the user, remembered or
	// not, and returns only the remembered devices of each page, so a page can
	// be empty and still carry a PaginationToken: every page has to be read.
	const devicesByKey = new Map<string, DeviceType>();
	const seenTokens = new Set<string>();
	let paginationToken: string | undefined;
	do {
		const response = await listDevices(
			{
				region: getRegionFromUserPoolId(userPoolId),
				userAgentValue: getAuthUserAgentValue(AuthAction.FetchDevices),
			},
			{
				AccessToken: tokens.accessToken.toString(),
				Limit: MAX_DEVICES,
				PaginationToken: paginationToken,
			},
		);
		// A device removed between two page reads can shift a later device onto
		// both pages.
		for (const device of response.Devices ?? []) {
			if (device.DeviceKey && !devicesByKey.has(device.DeviceKey)) {
				devicesByKey.set(device.DeviceKey, device);
			}
		}
		// A token Cognito already returned would make this loop forever.
		const nextToken = response.PaginationToken;
		paginationToken =
			nextToken && !seenTokens.has(nextToken) ? nextToken : undefined;
		if (paginationToken) seenTokens.add(paginationToken);
	} while (paginationToken);

	return parseDevicesResponse([...devicesByKey.values()]);
}

const parseDevicesResponse = async (
	devices: DeviceType[],
): Promise<FetchDevicesOutput> => {
	return devices.map(
		({
			DeviceKey: id = '',
			DeviceAttributes = [],
			DeviceCreateDate,
			DeviceLastModifiedDate,
			DeviceLastAuthenticatedDate,
		}) => {
			let deviceName: string | undefined;
			const attributes = DeviceAttributes.reduce(
				(attrs: any, { Name, Value }) => {
					if (Name && Value) {
						if (Name === 'device_name') deviceName = Value;
						attrs[Name] = Value;
					}

					return attrs;
				},
				{},
			);

			const result: AWSAuthDevice = {
				id,
				name: deviceName,
				attributes,
				createDate: DeviceCreateDate
					? new Date(DeviceCreateDate * 1000)
					: undefined,
				lastModifiedDate: DeviceLastModifiedDate
					? new Date(DeviceLastModifiedDate * 1000)
					: undefined,
				lastAuthenticatedDate: DeviceLastAuthenticatedDate
					? new Date(DeviceLastAuthenticatedDate * 1000)
					: undefined,
			};

			return result;
		},
	);
};
