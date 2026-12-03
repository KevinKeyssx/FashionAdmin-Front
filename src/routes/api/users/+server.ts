import type { RequestHandler } from './$types';
import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const GET: RequestHandler = async ({ url }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.AUTH.USERS,
		method       : 'GET',
		searchParams : url.searchParams,
		sendSecret   : true,
	});
};

export const POST: RequestHandler = async ({ request }): Promise<Response> => {
	const body: unknown = await request.json().catch( () => ({}) );
	const requesterId: string | null = request.headers.get( 'x-requester-id' );

	const extraHeaders: Record<string, string> = {};
	if ( requesterId ) {
		extraHeaders[ 'x-requester-id' ] = requesterId;
	}

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.AUTH.USERS,
		method       : 'POST',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
		extraHeaders,
	});
};
