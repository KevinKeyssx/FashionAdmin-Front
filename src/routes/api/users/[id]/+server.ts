import type { RequestHandler } from './$types';
import { proxyToBackend } from '$lib/server/api-proxy';
import { EXTERNAL_ENDPOINT } from '$lib/utils/endpoints';

export const GET: RequestHandler = async ({ params }): Promise<Response> => {
	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.AUTH.USER_DETAIL( params.id ),
		method       : 'GET',
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};

export const PATCH: RequestHandler = async ({ params, request }): Promise<Response> => {
	const body: unknown = await request.json().catch( () => ({}) );
	const requesterId: string | null = request.headers.get( 'x-requester-id' );

	const extraHeaders: Record<string, string> = {};
	if ( requesterId ) {
		extraHeaders[ 'x-requester-id' ] = requesterId;
	}

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.AUTH.USER_UPDATE( params.id ),
		method       : 'PATCH',
		body,
		searchParams : new URLSearchParams(),
		sendSecret   : true,
		extraHeaders,
	});
};

export const DELETE: RequestHandler = async ({ params, request }): Promise<Response> => {
	const requesterId: string | null = request.headers.get( 'x-requester-id' );

	const extraHeaders: Record<string, string> = {};
	if ( requesterId ) {
		extraHeaders[ 'x-requester-id' ] = requesterId;
	}

	return proxyToBackend({
		endpoint     : EXTERNAL_ENDPOINT.AUTH.USER_DELETE( params.id ),
		method       : 'DELETE',
		searchParams : new URLSearchParams(),
		sendSecret   : true,
		extraHeaders,
	});
};
