import type { RequestHandler } from './$types';

import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const POST: RequestHandler = async ({ params, request }): Promise<Response> => {
	const body: unknown = await request.json().catch( () => ({}) );

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.VARIANTS.IMAGES( params.variantId ),
		method       : 'POST',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
