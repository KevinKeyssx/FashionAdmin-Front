<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import Header from '$lib/components/layout/Header.svelte';
	import { authStore } from '$lib/stores/auth.svelte';

	interface Props {
		children : Snippet;
	}

	let { children }: Props = $props();

	onMount( async (): Promise<void> => {
		if ( !authStore.isAuthenticated ) {
			await goto( '/login' );
		}
	});
</script>

{#if ( authStore.isAuthenticated )}
	<div class="min-h-screen bg-base text-primary flex">
		<!-- Left Sidebar -->
		<Sidebar />

		<!-- Main Content Area -->
		<div class="flex-1 flex flex-col min-w-0">
			<Header />
			<main class="flex-1 p-6 sm:p-8 overflow-x-clip">
				<div class="max-w-7xl mx-auto">
					{@render children()}
				</div>
			</main>
		</div>
	</div>
{:else}
	<div class="min-h-screen flex items-center justify-center bg-base text-secondary text-sm">
		Verificando acceso...
	</div>
{/if}
