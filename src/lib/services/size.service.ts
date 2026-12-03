import { clientEnv } from '$lib/config/client-env';
import { INTERNAL_ENDPOINT } from '$lib/utils/endpoints';
import { formatAppError, type AppErrorPayload } from '$lib/utils/error-catalog';
import type {
	SizeItem,
	CreateSizeDto,
	UpdateSizeDto,
} from '$lib/types/size';

export type { CreateSizeDto, UpdateSizeDto };

export interface GetSizesParams {
	query?           : string;
	status?          : 'ALL' | 'ACTIVE' | 'INACTIVE';
	subcategoryId?   : string;
	subcategorySlug? : string;
}

export const getSizes = async ( params?: GetSizesParams ): Promise<SizeItem[]> => {
	const searchParams: URLSearchParams = new URLSearchParams();

	if ( params?.query && params.query.trim().length > 0 ) {
		searchParams.set( 'query', params.query.trim() );
	}

	if ( params?.status ) {
		searchParams.set( 'status', params.status );
	}

	if ( params?.subcategoryId && params.subcategoryId !== 'ALL' ) {
		searchParams.set( 'subcategoryId', params.subcategoryId );
	}

	if ( params?.subcategorySlug ) {
		searchParams.set( 'subcategorySlug', params.subcategorySlug );
	}

	const queryString: string = searchParams.toString().length > 0
		? `?${ searchParams.toString() }`
		: '';

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SIZES.LIST }${ queryString }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SIZ-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const getSizeById = async ( id: string ): Promise<SizeItem> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SIZES.DETAIL( id ) }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SIZ-001', message: '', statusCode: 404 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const createSize = async ( dto: CreateSizeDto ): Promise<SizeItem> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SIZES.CREATE }`, {
		method  : 'POST',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SIZ-002', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const updateSize = async ( id: string, dto: UpdateSizeDto ): Promise<SizeItem> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SIZES.UPDATE( id ) }`, {
		method  : 'PATCH',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SIZ-003', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const deleteSize = async ( id: string ): Promise<void> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SIZES.DELETE( id ) }`, {
		method : 'DELETE',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SIZ-004', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}
};

export const downloadSizesExportServer = async (
	format : 'excel' | 'pdf',
	params : GetSizesParams = {}
): Promise<void> => {
	const searchParams: URLSearchParams = new URLSearchParams();
	searchParams.set( 'format', format );

	if ( params.query?.trim() ) searchParams.set( 'query', params.query.trim() );
	if ( params.status ) searchParams.set( 'status', params.status );
	if ( params.subcategoryId && params.subcategoryId !== 'ALL' ) searchParams.set( 'subcategoryId', params.subcategoryId );

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/sizes/export?${ searchParams.toString() }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SIZ-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	const blob: Blob           = await res.blob();
	const downloadUrl: string  = window.URL.createObjectURL( blob );
	const a: HTMLAnchorElement = document.createElement( 'a' );
	a.href     = downloadUrl;
	a.download = format === 'pdf' ? 'tallas-catalogo.pdf' : 'tallas-catalogo.xlsx';
	document.body.appendChild( a );
	a.click();
	window.URL.revokeObjectURL( downloadUrl );
	document.body.removeChild( a );
};
