import { clientEnv } from '$lib/config/client-env';
import { INTERNAL_ENDPOINT } from '$lib/utils/endpoints';
import { formatAppError, type AppErrorPayload } from '$lib/utils/error-catalog';
import type {
	Category,
	CategoryWithCounts,
	CreateCategoryDto,
	UpdateCategoryDto,
} from '$lib/types/category';

export interface GetCategoriesParams {
	query?            : string;
	status?           : 'ALL' | 'ACTIVE' | 'INACTIVE';
	hasSubcategories? : 'ALL' | 'WITH' | 'WITHOUT';
}

export const getCategories = async ( params?: GetCategoriesParams ): Promise<CategoryWithCounts[]> => {
	const searchParams: URLSearchParams = new URLSearchParams();

	if ( params?.query && params.query.trim().length > 0 ) {
		searchParams.set( 'query', params.query.trim() );
	}

	if ( params?.status ) {
		searchParams.set( 'status', params.status );
	}

	if ( params?.hasSubcategories && params.hasSubcategories !== 'ALL' ) {
		searchParams.set( 'hasSubcategories', params.hasSubcategories );
	}

	const queryString: string = searchParams.toString().length > 0
		? `?${ searchParams.toString() }`
		: '';

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.CATEGORIES.LIST }${ queryString }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CAT-001', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const getCategoryById = async ( idOrSlug: string ): Promise<CategoryWithCounts> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.CATEGORIES.DETAIL( idOrSlug ) }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CAT-001', message: '', statusCode: 404 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const createCategory = async ( dto: CreateCategoryDto ): Promise<Category> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.CATEGORIES.CREATE }`, {
		method  : 'POST',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CAT-002', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const updateCategory = async ( id: string, dto: UpdateCategoryDto ): Promise<Category> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.CATEGORIES.UPDATE( id ) }`, {
		method  : 'PATCH',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify( dto ),
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CAT-003', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const deleteCategory = async ( id: string ): Promise<void> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.CATEGORIES.DELETE( id ) }`, {
		method : 'DELETE',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CAT-004', message: '', statusCode: 400 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}
};

export const downloadCategoriesExportServer = async (
	format : 'excel' | 'pdf',
	params : GetCategoriesParams = {}
): Promise<void> => {
	const searchParams: URLSearchParams = new URLSearchParams();
	searchParams.set( 'format', format );

	if ( params.query?.trim() ) searchParams.set( 'query', params.query.trim() );
	if ( params.status ) searchParams.set( 'status', params.status );
	if ( params.hasSubcategories && params.hasSubcategories !== 'ALL' ) {
		searchParams.set( 'hasSubcategories', params.hasSubcategories );
	}

	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/categories/export?${ searchParams.toString() }` );

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-CAT-005', message: '', statusCode: 500 }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	const blob: Blob = await res.blob();
	const downloadUrl: string = window.URL.createObjectURL( blob );
	const a: HTMLAnchorElement = document.createElement( 'a' );
	a.href = downloadUrl;
	a.download = format === 'pdf' ? 'categorias.pdf' : 'categorias.xlsx';
	document.body.appendChild( a );
	a.click();
	window.URL.revokeObjectURL( downloadUrl );
	document.body.removeChild( a );
};
