import type { RequestHandler } from './$types';

import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';


export const GET: RequestHandler = async ({ url }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.LIST,
		method       : 'GET',
		searchParams : url.searchParams,
		sendSecret   : true,
	});
};

export const POST: RequestHandler = async ({ request }): Promise<Response> => {
	const contentType: string = request.headers.get( 'content-type' ) || '';
	const body: FormData | unknown = contentType.includes( 'multipart/form-data' )
		? await request.formData()
		: await request.json().catch( () => ({}) );

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.PRODUCTS.CREATE,
		method       : 'POST',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
