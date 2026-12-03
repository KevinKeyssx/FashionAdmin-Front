import { clientEnv } from '$lib/config/client-env';
import { INTERNAL_ENDPOINT } from '$lib/utils/endpoints';
import { formatAppError, type AppErrorPayload } from '$lib/utils/error-catalog';
import type {
	ColorFamily,
	ColorItem,
	CreateColorDto,
	UpdateColorDto,
} from '$lib/types/color';

export type { CreateColorDto, UpdateColorDto };

export interface GetColorsParams {
	query?       : string;
	status?      : 'ALL' | 'ACTIVE' | 'INACTIVE';
	colorFamily? : ColorFamily | 'ALL';
}

export const getColors = async ( params?: GetColorsParams ): Promise<ColorItem[]> => {
	const searchParams: URLSearchParams = new URLSearchParams();

	if ( params?.query && params.query.trim().length > 0 ) {
		searchParams.set( 'query', params.query.trim() );
	}

	if ( params?.status ) {
		searchParams.set( 'status', params.status );
	}

	if ( params?.colorFamily && params.colorFamily !== 'ALL' ) {
		searchParams.set( 'colorFamily', params.colorFamily );
	}

	const queryString: string = searchParams.toString().length > 0
		? `?${ searchParams.toString() }`
		: '';

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.COLORS.LIST }${ queryString }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CLR-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const getColorById = async ( idOrName: string ): Promise<ColorItem> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.COLORS.DETAIL( idOrName ) }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CLR-001', message: '', statusCode: 404 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const createColor = async ( dto: CreateColorDto ): Promise<ColorItem> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.COLORS.CREATE }`, {
		method  : 'POST',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CLR-002', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const updateColor = async ( id: string, dto: UpdateColorDto ): Promise<ColorItem> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.COLORS.UPDATE( id ) }`, {
		method  : 'PATCH',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CLR-003', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const deleteColor = async ( id: string ): Promise<void> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.COLORS.DELETE( id ) }`, {
		method : 'DELETE',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CLR-004', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}
};

export const downloadColorsExportServer = async (
	format : 'excel' | 'pdf',
	params : GetColorsParams = {}
): Promise<void> => {
	const searchParams: URLSearchParams = new URLSearchParams();
	searchParams.set( 'format', format );

	if ( params.query?.trim() ) searchParams.set( 'query', params.query.trim() );
	if ( params.status ) searchParams.set( 'status', params.status );
	if ( params.colorFamily && params.colorFamily !== 'ALL' ) searchParams.set( 'colorFamily', params.colorFamily );

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/colors/export?${ searchParams.toString() }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CLR-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	const blob: Blob           = await res.blob();
	const downloadUrl: string  = window.URL.createObjectURL( blob );
	const a: HTMLAnchorElement = document.createElement( 'a' );
	a.href     = downloadUrl;
	a.download = format === 'pdf' ? 'colores-catalogo.pdf' : 'colores-catalogo.xlsx';
	document.body.appendChild( a );
	a.click();
	window.URL.revokeObjectURL( downloadUrl );
	document.body.removeChild( a );
};
