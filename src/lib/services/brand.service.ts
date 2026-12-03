import { clientEnv } from '$lib/config/client-env';
import { INTERNAL_ENDPOINT } from '$lib/utils/endpoints';
import { formatAppError, type AppErrorPayload } from '$lib/utils/error-catalog';
import type {
	Brand,
	BrandWithCounts,
	CreateBrandDto,
	UpdateBrandDto,
} from '$lib/types/brand';

export type { CreateBrandDto, UpdateBrandDto };

export interface GetBrandsParams {
	query?  : string;
	status? : 'ALL' | 'ACTIVE' | 'INACTIVE';
}

export const getBrands = async ( params?: GetBrandsParams ): Promise<BrandWithCounts[]> => {
	const searchParams: URLSearchParams = new URLSearchParams();

	if ( params?.query && params.query.trim().length > 0 ) {
		searchParams.set( 'query', params.query.trim() );
	}

	if ( params?.status ) {
		searchParams.set( 'status', params.status );
	}

	const queryString: string = searchParams.toString().length > 0
		? `?${ searchParams.toString() }`
		: '';

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.BRANDS.LIST }${ queryString }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-BRD-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const getBrandById = async ( idOrSlug: string ): Promise<BrandWithCounts> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.BRANDS.DETAIL( idOrSlug ) }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-BRD-001', message: '', statusCode: 404 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const createBrand = async ( dto: CreateBrandDto ): Promise<Brand> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.BRANDS.CREATE }`, {
		method  : 'POST',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-BRD-002', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const updateBrand = async ( id: string, dto: UpdateBrandDto ): Promise<Brand> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.BRANDS.UPDATE( id ) }`, {
		method  : 'PATCH',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-BRD-003', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const deleteBrand = async ( id: string ): Promise<void> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.BRANDS.DELETE( id ) }`, {
		method : 'DELETE',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-BRD-004', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}
};

export const downloadBrandsExportServer = async (
	format : 'excel' | 'pdf',
	params : GetBrandsParams = {}
): Promise<void> => {
	const searchParams: URLSearchParams = new URLSearchParams();
	searchParams.set( 'format', format );

	if ( params.query?.trim() ) searchParams.set( 'query', params.query.trim() );
	if ( params.status ) searchParams.set( 'status', params.status );

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/brands/export?${ searchParams.toString() }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-BRD-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	const blob: Blob = await res.blob();
	const downloadUrl: string = window.URL.createObjectURL( blob );
	const a: HTMLAnchorElement = document.createElement( 'a' );
	a.href = downloadUrl;
	a.download = format === 'pdf' ? 'marcas.pdf' : 'marcas.xlsx';
	document.body.appendChild( a );
	a.click();
	window.URL.revokeObjectURL( downloadUrl );
	document.body.removeChild( a );
};
