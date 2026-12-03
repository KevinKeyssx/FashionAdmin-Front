<script lang="ts">
	export type StatusFilterValue = 'ALL' | 'ACTIVE' | 'INACTIVE';

	export interface StatusFilterOption {
		value : StatusFilterValue;
		label : string;
	}

	interface Props {
		value?   : StatusFilterValue;
		label?   : string;
		options? : StatusFilterOption[];
		onchange : ( value: StatusFilterValue ) => void;
	}

	let {
		value = 'ALL',
		label = 'Estado',
		options = [
			{ value: 'ALL', label: 'Todos' },
			{ value: 'ACTIVE', label: 'Activos' },
			{ value: 'INACTIVE', label: 'Inactivos' },
		],
		onchange,
	}: Props = $props();

	const handleStatusChange = ( nextStatus: StatusFilterValue ): void => {
		onchange( nextStatus );
	};
</script>

<div class="space-y-2">
	{#if ( label )}
		<span class="text-xs font-semibold text-secondary uppercase tracking-wider block">
			{ label }
		</span>
	{/if}
	<div class="grid grid-cols-3 gap-1 bg-elevated p-1 rounded-2xl border border-border">
		{#each options as opt ( opt.value )}
			<button
				type="button"
				onclick={ () => handleStatusChange( opt.value ) }
				class="px-3 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap { value === opt.value ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/25' : 'text-secondary hover:text-primary' }"
			>
				{ opt.label }
			</button>
		{/each}
	</div>
</div>
