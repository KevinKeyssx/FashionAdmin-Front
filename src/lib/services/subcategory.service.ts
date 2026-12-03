import { clientEnv } from '$lib/config/client-env';
import { INTERNAL_ENDPOINT } from '$lib/utils/endpoints';
import { formatAppError, type AppErrorPayload } from '$lib/utils/error-catalog';
import type {
	SubcategoryWithRelations,
	CreateSubcategoryDto,
	UpdateSubcategoryDto,
} from '$lib/types/category';

export interface GetSubcategoriesParams {
	query?      : string;
	categoryId? : string;
	status?     : 'ALL' | 'ACTIVE' | 'INACTIVE';
}

export const getSubcategories = async ( params?: GetSubcategoriesParams ): Promise<SubcategoryWithRelations[]> => {
	const searchParams: URLSearchParams = new URLSearchParams();

	if ( params?.query && params.query.trim().length > 0 ) {
		searchParams.set( 'query', params.query.trim() );
	}

	if ( params?.categoryId ) {
		searchParams.set( 'categoryId', params.categoryId );
	}

	if ( params?.status ) {
		searchParams.set( 'status', params.status );
	}

	const queryString: string = searchParams.toString().length > 0
		? `?${ searchParams.toString() }`
		: '';

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SUBCATEGORIES.LIST }${ queryString }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const getSubcategoryById = async ( idOrSlug: string ): Promise<SubcategoryWithRelations> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SUBCATEGORIES.DETAIL( idOrSlug ) }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-001', message: '', statusCode: 404 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const createSubcategory = async ( dto: CreateSubcategoryDto ): Promise<SubcategoryWithRelations> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SUBCATEGORIES.CREATE }`, {
		method  : 'POST',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-002', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const updateSubcategory = async ( id: string, dto: UpdateSubcategoryDto ): Promise<SubcategoryWithRelations> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SUBCATEGORIES.UPDATE( id ) }`, {
		method  : 'PATCH',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-003', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const setSubcategorySizes = async (
	id      : string,
	sizeIds : string[]
): Promise<SubcategoryWithRelations> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SUBCATEGORIES.SIZES( id ) }`, {
		method  : 'PUT',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify({ sizeIds }),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-003', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const deleteSubcategory = async ( id: string ): Promise<void> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.SUBCATEGORIES.DELETE( id ) }`, {
		method : 'DELETE',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-004', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}
};

export const downloadSubcategoriesExportServer = async (
	format : 'excel' | 'pdf',
	params : GetSubcategoriesParams = {}
): Promise<void> => {
	const searchParams: URLSearchParams = new URLSearchParams();
	searchParams.set( 'format', format );

	if ( params.query?.trim() ) searchParams.set( 'query', params.query.trim() );
	if ( params.categoryId ) searchParams.set( 'categoryId', params.categoryId );
	if ( params.status ) searchParams.set( 'status', params.status );

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/subcategories/export?${ searchParams.toString() }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SUBCAT-005', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	const blob: Blob = await res.blob();
	const downloadUrl: string = window.URL.createObjectURL( blob );
	const a: HTMLAnchorElement = document.createElement( 'a' );
	a.href = downloadUrl;
	a.download = format === 'pdf' ? 'subcategorias.pdf' : 'subcategorias.xlsx';
	document.body.appendChild( a );
	a.click();
	window.URL.revokeObjectURL( downloadUrl );
	document.body.removeChild( a );
};
