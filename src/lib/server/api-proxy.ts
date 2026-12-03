import { json } from '@sveltejs/kit';
import { serverEnv } from '$lib/config/server-env';
import { sanitizeBackendError, type AppErrorPayload } from '$lib/utils/error-catalog';

export interface ProxyOptions {
	endpoint     : string;
	method?      : 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	body?        : unknown;
	searchParams : URLSearchParams;
	sendSecret?  : boolean;
	extraHeaders?: Record<string, string>;
}

export const proxyToBackend = async ({
	endpoint,
	method = 'GET',
	body,
	searchParams,
	sendSecret = true,
	extraHeaders = {},
}: ProxyOptions ): Promise<Response> => {
	const queryString: string = searchParams && searchParams.toString().length > 0
		? `?${ searchParams.toString() }`
		: '';
	const targetUrl: string = `${ serverEnv.BACKEND_API_URL }/${ endpoint }${ queryString }`;

	try {
		const isFormData: boolean = typeof FormData !== 'undefined' && body instanceof FormData;

		const headers: Record<string, string> = {
			...extraHeaders,
		};

		if ( !isFormData && body !== undefined ) {
			headers[ 'Content-Type' ] = 'application/json';
		}

		if ( sendSecret ) {
			headers[ 'x-secret' ] = serverEnv.X_SECRET;
		}

		const requestBody: BodyInit | undefined = isFormData
			? ( body as FormData )
			: ( body !== undefined ? JSON.stringify( body ) : undefined );

		const res: Response = await fetch( targetUrl, {
			method,
			headers,
			body : requestBody,
		});

		const data: unknown = await res.json().catch( () => ({}) );

		if ( !res.ok ) {
			console.error( `[Backend Proxy Error ${ res.status }] from ${ targetUrl }:`, data );
			const sanitized: AppErrorPayload = sanitizeBackendError( res.status, endpoint, data );
			return json( sanitized, { status: res.status });
		}

		return json( data, { status: res.status });
	} catch ( error: unknown ) {
		console.error( `[Admin BFF Proxy Network Error] No se pudo conectar con ${ targetUrl }:`, error );
		const errorPayload: AppErrorPayload = {
			code       : 'FG-NET-001',
			message    : 'Error de comunicación con el servicio central. Intenta más tarde.',
			statusCode : 503,
		};
		return json( errorPayload, {
			status : 503,
		});
	}
};
