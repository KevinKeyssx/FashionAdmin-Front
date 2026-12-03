import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

if ( typeof process.loadEnvFile === 'function' ) {
	try {
		process.loadEnvFile();
	} catch {
		// Ignorar si el archivo .env no existe
	}
}

export default defineConfig({
	plugins : [
		tailwindcss(),
		sveltekit({
			adapter : adapter(),
			alias   : {
				$lib : 'src/lib',
			},
		}),
	],
	server : {
		port : 5174,
	},
	ssr : {
		noExternal : [ 'bits-ui' ],
	},
});
