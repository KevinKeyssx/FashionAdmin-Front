<script lang="ts">
	import { page } from '$app/state';
	import { ChevronRight, ShieldCheck } from '@lucide/svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { authStore } from '$lib/stores/auth.svelte';

	interface Props {
		class? : string;
	}

	let {
		class : className = '',
	}: Props = $props();

	const currentSection = $derived(
		page.url.pathname.split( '/' )[ 1 ] || 'dashboard'
	);

	const sectionLabels: Record<string, string> = {
		dashboard  : 'Dashboard',
		products   : 'Productos',
		categories : 'Categorías',
		brands     : 'Marcas',
		attributes : 'Atributos',
		users      : 'Usuarios',
		seed       : 'Seed Data',
	};
</script>

<header
	class="h-16 px-6 bg-base/80 backdrop-blur-md border-b border-border flex items-center justify-between sticky top-0 z-20 { className }"
>
	<!-- Left: Breadcrumb -->
	<nav class="flex items-center gap-2 text-xs text-muted-text">
		<span class="font-medium text-secondary">Admin</span>
		<ChevronRight class="w-3.5 h-3.5 text-muted-text" />
		<span class="font-bold text-gold-500 capitalize">
			{ sectionLabels[ currentSection ] ?? currentSection }
		</span>
	</nav>

	<!-- Right: Role badge + Theme toggle -->
	<div class="flex items-center gap-3">
		<div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-500/15 text-rose-500 border border-rose-500/30">
			<ShieldCheck class="w-3.5 h-3.5" />
			<span>Admin Autorizado</span>
		</div>

		<ThemeToggle />
	</div>
</header>
