import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { serverEnv } from '$lib/config/server-env';

export const GET: RequestHandler = async ({ url }): Promise<Response> => {
	const format: string = url.searchParams.get( 'format' ) || 'excel';
	const endpoint: string = format === 'pdf' ? 'subcategories/export/pdf' : 'subcategories/export/excel';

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
					code       : 'FG-SUBCAT-005',
					message    : 'Error al exportar subcategorías desde el servidor central',
					statusCode : res.status,
				},
				{ status: res.status }
			);
		}

		const blob: Blob = await res.blob();
		const filename: string = format === 'pdf' ? 'subcategorias.pdf' : 'subcategorias.xlsx';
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
		console.error( `[Admin Subcategories Export Error] Fallo al exportar desde ${ targetUrl }:`, error );
		return json(
			{
				code       : 'FG-NET-001',
				message    : 'Error de red al conectar con el servidor',
				statusCode : 503,
			},
			{ status: 503 }
		);
	}
};
