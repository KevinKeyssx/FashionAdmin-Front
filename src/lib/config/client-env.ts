import { z } from 'zod';

const clientEnvSchema = z.object({
	PUBLIC_API_BASE            : z.string().default( '/api' ),
	PUBLIC_CLOUDINARY_BASE_URL : z.string().default( 'https://res.cloudinary.com/your_cloud_name/image/upload' ),
	IS_DEV                     : z.boolean().default( true ),
});

export type ClientEnv = z.infer<typeof clientEnvSchema>;

const parsedClientEnv = clientEnvSchema.safeParse({
	PUBLIC_API_BASE            : import.meta.env.PUBLIC_API_BASE ?? '/api',
	PUBLIC_CLOUDINARY_BASE_URL : import.meta.env.PUBLIC_CLOUDINARY_BASE_URL ?? 'https://res.cloudinary.com/your_cloud_name/image/upload',
	IS_DEV                     : Boolean( import.meta.env.DEV ),
});

if ( !parsedClientEnv.success ) {
	console.error( 'Error en variables de entorno cliente (Admin):', parsedClientEnv.error.format() );
	throw new Error( 'Variables de entorno inválidas para el cliente admin.' );
}

export const clientEnv: ClientEnv = parsedClientEnv.data;
