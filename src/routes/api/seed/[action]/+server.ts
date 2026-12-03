import { json, error } from '@sveltejs/kit';
import { serverEnv } from '$lib/config/server-env';
import type { RequestHandler } from './$types';
import { proxyToBackend } from '$lib/server/api-proxy';

export const POST: RequestHandler = async ({ params }): Promise<Response> => {
	if ( !serverEnv.IS_DEV ) {
		return json(
			{
				code       : 'FG-SEED-001',
				message    : 'Los servicios de seed están estrictamente deshabilitados en entorno de producción',
				statusCode : 403,
			},
			{ status: 403 }
		);
	}

	const action: string = params.action;
	if ( action !== 'populate' && action !== 'clear' && action !== 'reset' ) {
		throw error( 400, 'Acción de seed inválida' );
	}

	return proxyToBackend({
		endpoint     : `seed/${ action }`,
		method       : 'POST',
		searchParams : new URLSearchParams(),
		sendSecret   : true,
	});
};
