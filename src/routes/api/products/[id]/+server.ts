import type { RequestHandler } from './$types';

import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';


export const GET: RequestHandler = async ({ params, url }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.DETAIL( params.id ),
		method       : 'GET',
		searchParams : url.searchParams,
		sendSecret   : true,
	});
};

export const PATCH: RequestHandler = async ({ params, request }): Promise<Response> => {
	const body: unknown = await request.json().catch( () => ({}) );

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.UPDATE( params.id ),
		method       : 'PATCH',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};

export const DELETE: RequestHandler = async ({ params }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.DELETE( params.id ),
		method       : 'DELETE',
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
