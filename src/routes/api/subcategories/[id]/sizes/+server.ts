import type { RequestHandler } from './$types';

import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const PUT: RequestHandler = async ({ params, request }): Promise<Response> => {
	const body: unknown = await request.json().catch( () => ({}) );

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.SUBCATEGORIES.SIZES( params.id ),
		method       : 'PUT',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
