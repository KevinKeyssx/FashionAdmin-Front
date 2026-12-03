import { auth } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import type { RequestEvent } from '@sveltejs/kit';

export interface HandleInput {
	event   : RequestEvent;
	resolve : ( event: RequestEvent ) => Promise<Response>;
}

export const handle = async ({ event, resolve }: HandleInput ): Promise<Response> => {
	const session = await auth.api.getSession({
		headers : event.request.headers,
	});

	if ( session ) {
		event.locals.session = session.session;
		event.locals.user    = session.user as any;
	} else {
		event.locals.session = null;
		event.locals.user    = null;
	}

	return await svelteKitHandler({
		event,
		resolve,
		auth,
		building : false,
	});
};
