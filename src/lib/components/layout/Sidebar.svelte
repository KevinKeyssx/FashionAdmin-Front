<script lang="ts">
	import { page } from '$app/state';
	import {
		LayoutDashboard,
		Package,
		FolderTree,
		Tag,
		Palette,
		Sliders,
		Users,
		Database,
		LogOut,
	} from '@lucide/svelte';
	import Logo from './Logo.svelte';
	import { authStore } from '$lib/stores/auth.svelte';
	import { authClient } from '$lib/client';
	import { clientEnv } from '$lib/config/client-env';

	interface Props {
		class? : string;
	}

	let {
		class : className = '',
	}: Props = $props();

	const baseNavItems = [
		{ label: 'Dashboard',  href: '/dashboard',  icon: LayoutDashboard },
		{ label: 'Productos',  href: '/products',   icon: Package },
		{ label: 'Categorías', href: '/categories', icon: FolderTree },
		{ label: 'Marcas',     href: '/brands',     icon: Tag },
		{ label: 'Colores',    href: '/colors',     icon: Palette },
		{ label: 'Atributos',  href: '/attributes', icon: Sliders },
		{ label: 'Usuarios',   href: '/users',      icon: Users },
	];

	const navItems = clientEnv.IS_DEV
		? [ ...baseNavItems, { label: 'Seed Data', href: '/seed', icon: Database } ]
		: baseNavItems;

	const handleSignOut = async (): Promise<void> => {
		try {
			await authClient.signOut();
			authStore.clear();
			window.location.href = '/login';
		} catch ( error: unknown ) {
			console.error( 'Error al cerrar sesión:', error );
		}
	};
</script>

<aside
	class="w-64 shrink-0 bg-subtle border-r border-border h-screen sticky top-0 overflow-y-auto flex flex-col justify-between p-4 { className }"
>
	<div class="space-y-6">
		<!-- Brand Logo -->
		<div class="px-2 py-3 border-b border-border/60">
			<Logo size="md" />
		</div>

		<!-- Navigation Links -->
		<nav class="space-y-1">
			{#each navItems as item ( item.href )}
				{@const isActive = page.url.pathname === item.href || ( item.href !== '/dashboard' && page.url.pathname.startsWith( item.href ) )}
				{@const IconComponent = item.icon}
				<a
					href={ item.href }
					class="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 select-none { isActive ? 'bg-rose-500 text-white shadow-md shadow-rose-500/25 glow-rose' : 'text-secondary hover:text-primary hover:bg-elevated' }"
				>
					<IconComponent class="w-4 h-4 shrink-0" />
					<span>{ item.label }</span>
				</a>
			{/each}
		</nav>
	</div>

	<!-- Bottom Section: User Info & Sign Out -->
	<div class="pt-4 border-t border-border/60 space-y-3">
		{#if ( authStore.user )}
			<div class="flex items-center gap-3 px-2">
				{#if ( authStore.user.avatarUrl )}
					<img
						src={ authStore.user.avatarUrl }
						alt={ authStore.user.name }
						class="w-8 h-8 rounded-full border border-rose-400/40 object-cover"
					/>
				{:else}
					<div class="w-8 h-8 rounded-full bg-rose-500/20 text-rose-500 font-bold text-xs flex items-center justify-center border border-rose-500/30">
						{ authStore.user.name.charAt( 0 ).toUpperCase() }
					</div>
				{/if}

				<div class="flex flex-col min-w-0 flex-1">
					<span class="text-xs font-bold text-gold-500 truncate">
						{ authStore.user.name }
					</span>
					<span class="text-[10px] text-muted-text truncate">
						{ authStore.user.email }
					</span>
				</div>
			</div>
		{/if}

		<button
			type="button"
			onclick={ handleSignOut }
			class="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-2xl text-xs font-medium text-secondary hover:text-rose-500 hover:bg-rose-500/10 transition-colors duration-200 cursor-pointer"
		>
			<LogOut class="w-4 h-4" />
			<span>Cerrar sesión</span>
		</button>
	</div>
</aside>
