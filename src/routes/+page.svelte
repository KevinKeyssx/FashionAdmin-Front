<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { authStore } from '$lib/stores/auth.svelte';

	onMount( () => {
		if ( authStore.isAuthenticated ) {
			goto( '/dashboard' );
		} else {
			goto( '/login' );
		}
	});
</script>

<div class="min-h-screen flex items-center justify-center bg-base text-secondary text-sm">
	Redirigiendo...
</div>
