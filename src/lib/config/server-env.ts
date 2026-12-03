import { z } from 'zod';

if ( typeof process !== 'undefined' && typeof process.loadEnvFile === 'function' ) {
	try {
		process.loadEnvFile();
	} catch {
		// Ignorar si el archivo .env no existe o ya fue cargado
	}
}

const serverEnvSchema = z.object({
	BACKEND_API_URL      : z.string().url( 'BACKEND_API_URL debe ser una URL válida' ).default( 'http://localhost:3000/api/v1' ),
	X_SECRET             : z.string().min( 1, 'X_SECRET es requerida' ).default( 'fashion_glow_x_secret_change_me' ),
	BETTER_AUTH_SECRET   : z.string().default( 'fashion_glow_better_auth_secret_change_me' ),
	GOOGLE_CLIENT_ID     : z.string().min( 1, 'GOOGLE_CLIENT_ID es requerida' ),
	GOOGLE_CLIENT_SECRET : z.string().min( 1, 'GOOGLE_CLIENT_SECRET es requerida' ),
	IS_DEV               : z.boolean().default( true ),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

const rawBackendUrl = typeof process !== 'undefined' ? process.env?.BACKEND_API_URL : undefined;
const rawXSecret    = typeof process !== 'undefined' ? process.env?.X_SECRET : undefined;
const rawAuthSecret = typeof process !== 'undefined' ? process.env?.BETTER_AUTH_SECRET : undefined;
const rawClientId   = typeof process !== 'undefined' ? process.env?.GOOGLE_CLIENT_ID : undefined;
const rawClientSec  = typeof process !== 'undefined' ? process.env?.GOOGLE_CLIENT_SECRET : undefined;
const rawNodeEnv    = typeof process !== 'undefined' ? process.env?.NODE_ENV : 'development';

const parsedServerEnv = serverEnvSchema.safeParse({
	BACKEND_API_URL      : rawBackendUrl,
	X_SECRET             : rawXSecret,
	BETTER_AUTH_SECRET   : rawAuthSecret,
	GOOGLE_CLIENT_ID     : rawClientId,
	GOOGLE_CLIENT_SECRET : rawClientSec,
	IS_DEV               : rawNodeEnv !== 'production',
});

if ( !parsedServerEnv.success ) {
	console.error( 'Error en variables de entorno del servidor (Admin):', parsedServerEnv.error.format() );
	throw new Error( 'Variables de entorno inválidas para el servidor admin.' );
}

export const serverEnv: ServerEnv = parsedServerEnv.data;
