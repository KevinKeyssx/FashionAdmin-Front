<script lang="ts">
	import {
		Package,
		FolderTree,
		Tag,
		Users,
		Plus,
		Sparkles,
		ArrowRight,
		ExternalLink,
	} from '@lucide/svelte';
	import { authStore } from '$lib/stores/auth.svelte';

	const stats = [
		{
			title : 'Productos',
			value : '...',
			href  : '/products',
			icon  : Package,
			color : 'from-rose-500 to-pink-600',
		},
		{
			title : 'Categorías',
			value : '...',
			href  : '/categories',
			icon  : FolderTree,
			color : 'from-pink-500 to-rose-400',
		},
		{
			title : 'Marcas',
			value : '...',
			href  : '/brands',
			icon  : Tag,
			color : 'from-gold-500 to-amber-600',
		},
		{
			title : 'Administradores',
			value : '...',
			href  : '/users',
			icon  : Users,
			color : 'from-violet-500 to-indigo-600',
		},
	];

	const quickActions = [
		{ label: 'Crear Producto', href: '/products/new', icon: Plus, variant: 'primary' },
		{ label: 'Crear Categoría', href: '/categories/new', icon: Plus, variant: 'secondary' },
		{ label: 'Crear Marca', href: '/brands/new', icon: Plus, variant: 'secondary' },
		{ label: 'Gestionar Seed', href: '/seed', icon: Sparkles, variant: 'secondary' },
	];
</script>

<svelte:head>
	<title>Dashboard | Fashion Glow Admin</title>
</svelte:head>

<div class="space-y-8">
	<!-- Welcome Banner -->
	<section
		class="relative overflow-hidden rounded-3xl bg-linear-to-r from-rose-500 via-rose-600 to-gold-500 p-8 text-white shadow-xl shadow-rose-500/15"
	>
		<div class="relative z-10 max-w-2xl space-y-3">
			<div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase">
				<Sparkles class="w-3.5 h-3.5" />
				<span>Panel de Administración</span>
			</div>
			<h1 class="font-display font-bold text-3xl sm:text-4xl leading-tight">
				Hola, { authStore.user?.name ?? 'Administrador' }
			</h1>
			<p class="text-white/90 text-xs sm:text-sm leading-relaxed">
				Bienvenido al gestor central de Fashion Glow. Desde aquí puedes crear, editar y organizar todas las colecciones, prendas, marcas y atributos del catálogo.
			</p>
		</div>

		<!-- Decorative sparkles in background -->
		<div class="absolute -right-8 -bottom-8 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
	</section>

	<!-- Quick Stats Grid -->
	<section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
		{#each stats as stat ( stat.title )}
			{@const Icon = stat.icon}
			<a
				href={ stat.href }
				class="group p-5 rounded-3xl bg-subtle border border-border hover:border-rose-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/5 hover:-translate-y-0.5 flex items-center justify-between"
			>
				<div class="space-y-1">
					<span class="text-xs font-semibold text-muted-text uppercase tracking-wider block">
						{ stat.title }
					</span>
					<span class="font-display font-bold text-2xl text-gold-500 block">
						{ stat.value }
					</span>
				</div>
				<div class="w-12 h-12 rounded-2xl bg-linear-to-tr { stat.color } text-white flex items-center justify-center shadow-md">
					<Icon class="w-6 h-6" />
				</div>
			</a>
		{/each}
	</section>

	<!-- Quick Actions Section -->
	<section class="space-y-4">
		<h2 class="font-display font-bold text-lg text-gold-500">
			Acciones Rápidas
		</h2>

		<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
			{#each quickActions as action ( action.label )}
				{@const ActionIcon = action.icon}
				<a
					href={ action.href }
					class="p-4 rounded-2xl bg-subtle border border-border hover:border-rose-400/50 hover:bg-elevated transition-all duration-200 flex flex-col items-center justify-center gap-2 text-center group active:scale-98"
				>
					<div class="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors duration-200">
						<ActionIcon class="w-4 h-4" />
					</div>
					<span class="text-xs font-semibold text-primary group-hover:text-gold-500 transition-colors">
						{ action.label }
					</span>
				</a>
			{/each}
		</div>
	</section>

	<!-- External links / hints -->
	<section class="p-6 rounded-3xl bg-subtle border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
		<div class="space-y-1">
			<span class="text-xs font-bold text-gold-500 block">
				Catálogo Público
			</span>
			<span class="text-xs text-secondary block">
				Visualiza cómo los clientes ven los productos y colecciones en tiempo real.
			</span>
		</div>

		<a
			href="http://localhost:5173"
			target="_blank"
			rel="noreferrer"
			class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-elevated hover:bg-subtle border border-border hover:border-rose-400 text-xs font-semibold text-primary transition-colors cursor-pointer"
		>
			<span>Abrir Catálogo (5173)</span>
			<ExternalLink class="w-3.5 h-3.5" />
		</a>
	</section>
</div>
