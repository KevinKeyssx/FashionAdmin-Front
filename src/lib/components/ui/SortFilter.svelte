<script lang="ts">
	import { ArrowUpDown } from '@lucide/svelte';
	import Select, { type SelectOption } from '$lib/components/ui/Select.svelte';

	interface Props {
		value        : string;
		options      : SelectOption[];
		label?       : string;
		placeholder? : string;
		onchange     : ( value: string ) => void;
	}

	let {
		value,
		options,
		label = 'Ordenar Por',
		placeholder = 'Ordenar por...',
		onchange,
	}: Props = $props();
</script>

<div class="space-y-2">
	{#if ( label )}
		<div class="flex items-center gap-1.5 text-xs font-semibold text-secondary uppercase tracking-wider">
			<ArrowUpDown class="w-3.5 h-3.5 text-rose-500" />
			<span>{ label }</span>
		</div>
	{/if}
	<Select
		items={ options }
		value={ value }
		placeholder={ placeholder }
		onchange={ onchange }
	/>
</div>
