import { toSvelteKitHandler } from 'better-auth/svelte-kit';

import { auth } from '$lib/server/auth';

import type { RequestHandler } from './$types';


const handler = toSvelteKitHandler( auth );

export const GET: RequestHandler = async ( event ): Promise<Response> => {
	return await handler( event );
};

export const POST: RequestHandler = async ( event ): Promise<Response> => {
	return await handler( event );
};
