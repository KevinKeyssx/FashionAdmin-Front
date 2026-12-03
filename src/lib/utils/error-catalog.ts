export type AppErrorCode =
	| 'FG-AUTH-001'
	| 'FG-AUTH-002'
	| 'FG-PROD-001'
	| 'FG-PROD-002'
	| 'FG-PROD-003'
	| 'FG-PROD-004'
	| 'FG-PROD-IMG-001'
	| 'FG-PROD-IMG-002'
	| 'FG-PROD-IMG-003'
	| 'FG-PROD-IMG-004'
	| 'FG-PROD-IMG-005'
	| 'FG-PROD-VAR-004'
	| 'FG-VAR-001'
	| 'FG-VAR-002'
	| 'FG-VAR-003'
	| 'FG-CLR-001'
	| 'FG-CLR-002'
	| 'FG-CLR-003'
	| 'FG-CLR-004'
	| 'FG-SIZ-001'
	| 'FG-SIZ-002'
	| 'FG-SIZ-003'
	| 'FG-SIZ-004'
	| 'FG-SUBCAT-001'
	| 'FG-SUBCAT-002'
	| 'FG-SUBCAT-003'
	| 'FG-SUBCAT-004'
	| 'FG-CAT-001'
	| 'FG-CAT-002'
	| 'FG-BRD-001'
	| 'FG-BRD-002'
	| 'FG-BRD-003'
	| 'FG-BRD-004'
	| 'FG-USR-001'
	| 'FG-USR-002'
	| 'FG-USR-003'
	| 'FG-USR-004'
	| 'FG-USR-005'
	| 'FG-SEED-001'
	| 'FG-SEED-002'
	| 'FG-VAL-001'
	| 'FG-NET-001'
	| 'FG-SRV-500';

export interface AppErrorPayload {
	code       : AppErrorCode;
	message    : string;
	statusCode : number;
}

interface RawBackendErrorBody {
	code?    : string;
	message? : string | string[];
}

export const ERROR_CATALOG: Record<AppErrorCode, string> = {
	'FG-AUTH-001'     : 'Credenciales no autorizadas para este panel administrativo.',
	'FG-AUTH-002'     : 'Tu sesión no cuenta con los permisos necesarios o ha expirado.',
	'FG-PROD-001'     : 'No se pudo obtener el listado de productos del catálogo.',
	'FG-PROD-002'     : 'No se pudo registrar el nuevo producto. Verifica los datos.',
	'FG-PROD-003'     : 'No se pudo actualizar la información del producto.',
	'FG-PROD-004'     : 'No fue posible eliminar el producto seleccionado.',
	'FG-PROD-IMG-001' : 'No se pudieron procesar las imágenes al crear el producto.',
	'FG-PROD-IMG-002' : 'No se pudieron subir las imágenes adicionales al pool del producto.',
	'FG-PROD-IMG-003' : 'La cantidad de archivos enviados no coincide con los metadatos de imágenes.',
	'FG-PROD-IMG-004' : 'Existe un tempId duplicado en las imágenes del producto.',
	'FG-PROD-IMG-005' : 'Una variante referencia una imagen temporal que no fue adjuntada.',
	'FG-PROD-VAR-004' : 'Una o más tallas no están permitidas para la subcategoría seleccionada.',
	'FG-VAR-001'      : 'No se pudo crear la variante. Verifica si el SKU ya está registrado.',
	'FG-VAR-002'      : 'No se pudo actualizar la variante seleccionada.',
	'FG-VAR-003'      : 'No se pudo gestionar la imagen de la variante.',
	'FG-CLR-001'      : 'No se pudieron consultar los colores del catálogo.',
	'FG-CLR-002'      : 'No se pudo registrar el color. Verifica que el nombre y código hex sean válidos.',
	'FG-CLR-003'      : 'No se pudo actualizar el color seleccionado.',
	'FG-CLR-004'      : 'No se puede eliminar el color porque tiene variantes vinculadas.',
	'FG-SIZ-001'      : 'No se pudieron consultar las tallas del catálogo.',
	'FG-SIZ-002'      : 'No se pudo registrar la talla. Verifica que el nombre no esté duplicado.',
	'FG-SIZ-003'      : 'No se pudo actualizar la talla seleccionada.',
	'FG-SIZ-004'      : 'No se puede eliminar la talla porque tiene variantes vinculadas.',
	'FG-SUBCAT-001'   : 'No se pudieron consultar las subcategorías del catálogo.',
	'FG-SUBCAT-002'   : 'No se pudo registrar la nueva subcategoría.',
	'FG-SUBCAT-003'   : 'No se pudo actualizar la subcategoría o sus tallas asignadas.',
	'FG-SUBCAT-004'   : 'No se puede eliminar la subcategoría porque tiene productos asociados.',
	'FG-CAT-001'      : 'No se pudieron consultar las categorías del catálogo.',
	'FG-CAT-002'      : 'No se pudo registrar la nueva categoría.',
	'FG-BRD-001'      : 'No se pudieron consultar las marcas del catálogo.',
	'FG-BRD-002'      : 'No se pudo registrar la marca ingresada.',
	'FG-BRD-003'      : 'No se pudo actualizar la información de la marca.',
	'FG-BRD-004'      : 'No se puede eliminar la marca porque tiene productos vinculados en el catálogo.',
	'FG-USR-001'      : 'No se pudieron consultar los usuarios del sistema.',
	'FG-USR-002'      : 'No se pudo crear el usuario. Verifica que el correo no esté registrado.',
	'FG-USR-003'      : 'No se pudo actualizar la información del usuario.',
	'FG-USR-004'      : 'No se puede eliminar este usuario por restricciones de seguridad o sesión.',
	'FG-USR-005'      : 'No tienes permisos suficientes para modificar o eliminar a este administrador.',
	'FG-SEED-001'     : 'Los servicios de seed están estrictamente deshabilitados en entorno de producción.',
	'FG-SEED-002'     : 'Error al procesar la operación de datos de prueba (Seed).',
	'FG-VAL-001'      : 'Uno o más campos contienen información no válida.',
	'FG-NET-001'      : 'Error de comunicación con el servicio central. Intenta más tarde.',
	'FG-SRV-500'      : 'Ocurrió un error inesperado al procesar la solicitud.',
};

export const formatAppError = ( code: AppErrorCode, customMessage?: string ): string => {
	const desc: string = customMessage || ERROR_CATALOG[ code ] || ERROR_CATALOG[ 'FG-SRV-500' ];
	return `[${ code }] ${ desc }`;
};

const extractRawMessage = ( rawError?: unknown ): string | undefined => {
	if ( !rawError || typeof rawError !== 'object' ) {
		return undefined;
	}

	const raw = rawError as RawBackendErrorBody;

	if ( Array.isArray( raw.message ) && raw.message.length > 0 ) {
		return String( raw.message[ 0 ] );
	}

	if ( typeof raw.message === 'string' && raw.message.trim().length > 0 ) {
		return raw.message.trim();
	}

	return undefined;
};

export const sanitizeBackendError = (
	statusCode : number,
	endpoint   : string,
	rawError?  : unknown,
): AppErrorPayload => {
	let code: AppErrorCode = 'FG-SRV-500';
	const rawBody = ( rawError && typeof rawError === 'object' ? rawError : {} ) as RawBackendErrorBody;
	const rawCode: string | undefined = typeof rawBody.code === 'string' ? rawBody.code : undefined;

	if ( rawCode && rawCode in ERROR_CATALOG ) {
		code = rawCode as AppErrorCode;
		return {
			code,
			message : extractRawMessage( rawError ) || ERROR_CATALOG[ code ],
			statusCode,
		};
	}

	if ( endpoint.includes( 'seed' ) ) {
		code = statusCode === 403 ? 'FG-SEED-001' : 'FG-SEED-002';
	} else if ( endpoint.includes( 'users' ) ) {
		if ( statusCode === 403 ) code = 'FG-USR-005';
		else if ( statusCode === 409 ) code = 'FG-USR-002';
		else if ( statusCode === 404 ) code = 'FG-USR-001';
		else if ( statusCode === 400 ) code = 'FG-USR-004';
		else code = 'FG-USR-001';
	} else if ( endpoint.includes( 'auth' ) ) {
		code = statusCode === 401 || statusCode === 403 ? 'FG-AUTH-001' : 'FG-AUTH-002';
	} else if ( endpoint.includes( 'variants' ) ) {
		if ( endpoint.includes( 'images' ) ) code = 'FG-VAR-003';
		else if ( statusCode === 409 || statusCode === 400 ) code = 'FG-VAR-001';
		else code = 'FG-VAR-002';
	} else if ( endpoint.includes( 'products' ) ) {
		if ( statusCode === 404 ) code = 'FG-PROD-001';
		else if ( statusCode === 400 ) code = 'FG-VAL-001';
		else code = 'FG-PROD-002';
	} else if ( endpoint.includes( 'colors' ) ) {
		code = statusCode === 400 ? 'FG-CLR-004' : statusCode === 409 ? 'FG-CLR-002' : 'FG-CLR-001';
	} else if ( endpoint.includes( 'sizes' ) && !endpoint.includes( 'subcategories' ) ) {
		code = statusCode === 400 ? 'FG-SIZ-004' : statusCode === 409 ? 'FG-SIZ-002' : 'FG-SIZ-001';
	} else if ( endpoint.includes( 'subcategories' ) ) {
		code = statusCode === 400 ? 'FG-VAL-001' : 'FG-SUBCAT-001';
	} else if ( endpoint.includes( 'categories' ) ) {
		code = statusCode === 400 ? 'FG-VAL-001' : 'FG-CAT-001';
	} else if ( endpoint.includes( 'brands' ) ) {
		code = statusCode === 400 ? 'FG-VAL-001' : 'FG-BRD-001';
	} else if ( statusCode >= 500 ) {
		code = 'FG-SRV-500';
	}

	const rawMsg: string | undefined = ( statusCode === 400 || statusCode === 409 )
		? extractRawMessage( rawError )
		: undefined;

	return {
		code,
		message : rawMsg || ERROR_CATALOG[ code ],
		statusCode,
	};
};
