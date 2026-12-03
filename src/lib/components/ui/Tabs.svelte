<script lang="ts">
	import type { Component } from 'svelte';

	export interface TabItem {
		id     : string;
		label  : string;
		count? : number;
		icon?  : Component;
	}

	interface Props {
		tabs      : TabItem[];
		activeTab : string;
		onchange? : ( id: string ) => void;
	}

	let {
		tabs,
		activeTab = $bindable(),
		onchange,
	}: Props = $props();

	const handleSelect = ( id: string ): void => {
		activeTab = id;
		if ( onchange ) {
			onchange( id );
		}
	};
</script>

<div class="flex items-center justify-between border-b border-border pb-4">
	<div class="bg-subtle p-1.5 rounded-full border border-border inline-flex items-center gap-1.5 shadow-inner">
		{#each tabs as tab (tab.id)}
			{@const isActive = activeTab === tab.id}
			{@const IconComponent = tab.icon}
			<button
				type="button"
				onclick={ () => handleSelect( tab.id ) }
				class="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs transition-all duration-200 cursor-pointer { isActive ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/30 glow-rose' : 'text-secondary hover:text-primary hover:bg-elevated/60 font-medium' }"
			>
				{#if ( IconComponent )}
					<IconComponent class="w-3.5 h-3.5" />
				{/if}
				<span>{ tab.label }</span>
				{#if ( tab.count !== undefined )}
					<span class="px-1.5 py-0.5 rounded-full text-[10px] { isActive ? 'bg-white/20 text-white font-semibold' : 'bg-elevated text-secondary' }">
						{ tab.count }
					</span>
				{/if}
			</button>
		{/each}
	</div>
</div>
