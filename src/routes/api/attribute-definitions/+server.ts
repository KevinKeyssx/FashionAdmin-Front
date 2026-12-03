import type { RequestHandler } from './$types';
import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const GET: RequestHandler = async ({ url }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.ATTRIBUTE_DEFINITIONS.LIST,
		method       : 'GET',
		searchParams : url.searchParams,
		sendSecret   : true,
	});
};

export const POST: RequestHandler = async ({ request }): Promise<Response> => {
	const body: unknown = await request.json().catch( () => ({}) );

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.ATTRIBUTE_DEFINITIONS.CREATE,
		method       : 'POST',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
