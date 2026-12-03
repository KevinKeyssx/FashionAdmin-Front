/// <reference types="@sveltejs/kit" />

declare module '$app/environment' {
	export const browser: boolean;
	export const dev: boolean;
	export const building: boolean;
	export const version: string;
}

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user    : {
				id        : string;
				email     : string;
				name      : string;
				avatarUrl : string | null;
				role      : string;
			} | null;
			session : unknown | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
