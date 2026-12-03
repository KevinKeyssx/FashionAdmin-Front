import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { serverEnv } from '$lib/config/server-env';

export const GET: RequestHandler = async ({ url }): Promise<Response> => {
	const format: string   = url.searchParams.get( 'format' ) || 'excel';
	const endpoint: string = format === 'pdf' ? 'sizes/export/pdf' : 'sizes/export/excel';

	const forwardParams: URLSearchParams = new URLSearchParams( url.searchParams );
	forwardParams.delete( 'format' );

	const queryString: string = forwardParams.toString().length > 0
		? `?${ forwardParams.toString() }`
		: '';
	const targetUrl: string = `${ serverEnv.BACKEND_API_URL }/${ endpoint }${ queryString }`;

	try {
		const res: Response = await fetch( targetUrl, {
			method  : 'GET',
			headers : {
				'x-secret' : serverEnv.X_SECRET,
			},
		});

		if ( !res.ok ) {
			return json(
				{
					code       : 'FG-SIZ-001',
					message    : 'Error al exportar tallas desde el servidor central',
					statusCode : res.status,
				},
				{ status: res.status }
			);
		}

		const blob: Blob          = await res.blob();
		const filename: string    = format === 'pdf' ? 'tallas.pdf' : 'tallas.xlsx';
		const contentType: string = format === 'pdf'
			? 'application/pdf'
			: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

		return new Response( blob, {
			status  : 200,
			headers : {
				'Content-Type'        : contentType,
				'Content-Disposition' : `attachment; filename="${ filename }"`,
			},
		});
	} catch ( error: unknown ) {
		console.error( `[Admin Sizes Export Error] Fallo al exportar desde ${ targetUrl }:`, error );
		return json(
			{
				code       : 'FG-SRV-500',
				message    : 'Error interno en proxy de exportación de tallas',
				statusCode : 500,
			},
			{ status: 500 }
		);
	}
};
