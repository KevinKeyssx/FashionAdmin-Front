import type { RequestHandler } from './$types';

import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const DELETE: RequestHandler = async ({ params }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.VARIANTS( params.id ),
		method       : 'DELETE',
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
