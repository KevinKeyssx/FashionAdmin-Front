import type { RequestHandler } from './$types';

import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const GET: RequestHandler = async ({ params }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.POOL_IMAGES( params.id ),
		method       : 'GET',
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};

export const POST: RequestHandler = async ({ params, request }): Promise<Response> => {
	const formData: FormData = await request.formData();

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.POOL_IMAGES( params.id ),
		method       : 'POST',
		body         : formData,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
