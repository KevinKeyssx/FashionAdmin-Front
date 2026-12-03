import { clientEnv } from '$lib/config/client-env';
import { formatAppError, type AppErrorPayload } from '$lib/utils/error-catalog';
import type { SeedResult } from '$lib/types/seed';

export const populateSeed = async (): Promise<SeedResult> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/seed/populate`, {
		method : 'POST',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SEED-002', message: '', statusCode: res.status }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const clearSeed = async (): Promise<SeedResult> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/seed/clear`, {
		method : 'POST',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SEED-002', message: '', statusCode: res.status }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};

export const resetSeed = async (): Promise<SeedResult> => {
	const res: Response = await fetch( `${ clientEnv.PUBLIC_API_BASE }/seed/reset`, {
		method : 'POST',
	});

	if ( !res.ok ) {
		const err: AppErrorPayload = await res.json().catch( () => ({ code: 'FG-SEED-002', message: '', statusCode: res.status }) );
		throw new Error( formatAppError( err.code, err.message ) );
	}

	return await res.json();
};
