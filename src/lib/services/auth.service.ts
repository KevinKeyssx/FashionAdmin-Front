import { clientEnv } from '$lib/config/client-env';
import { INTERNAL_ENDPOINT } from '$lib/utils/endpoints';
import type { User, LoginAdminResponse } from '$lib/types/user';

export const loginAdminBackend = async ( email: string ): Promise<LoginAdminResponse> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/${ INTERNAL_ENDPOINT.AUTH.LOGIN_ADMIN }`, {
		method  : 'POST',
		headers : {
			'Content-Type' : 'application/json',
		},
		body    : JSON.stringify({ email }),
	});

	if ( !res.ok ) {
		const errorData: { message?: string } = await res.json().catch( () => ({ message: 'Error de autenticación' }) );
		throw new Error( errorData.message || 'No autorizado' );
	}

	return await res.json();
};
