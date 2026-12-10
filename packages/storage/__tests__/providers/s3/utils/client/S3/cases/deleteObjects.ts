// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { deleteObjects } from '../../../../../../../src/providers/s3/utils/client/s3data';
import { ApiFunctionalTestCase } from '../../testUtils/types';

import {
	DEFAULT_RESPONSE_HEADERS,
	defaultConfig,
	expectedMetadata,
} from './shared';

// API Reference: https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteObjects.html
const deleteObjectsHappyCaseVirtualHostedBucket: ApiFunctionalTestCase<
	typeof deleteObjects
> = [
	'happy case',
	'deleteObjects with virtual-hosted bucket',
	deleteObjects,
	defaultConfig,
	{
		Bucket: 'bucket',
		Delete: {
			Objects: [{ Key: 'key' }],
			Quiet: false,
		},
	},
	expect.objectContaining({
		url: expect.objectContaining({
			href: 'https://bucket.s3.us-east-1.amazonaws.com/?delete=',
		}),
		method: 'POST',
	}),
	{
		status: 200,
		headers: DEFAULT_RESPONSE_HEADERS,
		body: `<?xml version="1.0" encoding="UTF-8"?>
		<DeleteResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">
			<Deleted>
				<Key>key</Key>
			</Deleted>
		</DeleteResult>`,
	},
	{
		Deleted: [{ Key: 'key' }],
		Errors: [],
		$metadata: expect.objectContaining(expectedMetadata),
	},
];

const deleteObjectsHappyCaseDottedBucket: ApiFunctionalTestCase<
	typeof deleteObjects
> = [
	'happy case',
	'deleteObjects with dotted bucket',
	deleteObjects,
	defaultConfig,
	{
		Bucket: 'project.example.com',
		Delete: {
			Objects: [{ Key: 'key' }],
			Quiet: false,
		},
	},
	expect.objectContaining({
		url: expect.objectContaining({
			href: 'https://s3.us-east-1.amazonaws.com/project.example.com?delete=',
		}),
		method: 'POST',
	}),
	{
		status: 200,
		headers: DEFAULT_RESPONSE_HEADERS,
		body: `<?xml version="1.0" encoding="UTF-8"?>
		<DeleteResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">
			<Deleted>
				<Key>key</Key>
			</Deleted>
		</DeleteResult>`,
	},
	{
		Deleted: [{ Key: 'key' }],
		Errors: [],
		$metadata: expect.objectContaining(expectedMetadata),
	},
];

export default [
	deleteObjectsHappyCaseVirtualHostedBucket,
	deleteObjectsHappyCaseDottedBucket,
];
