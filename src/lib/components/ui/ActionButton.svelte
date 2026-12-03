<script lang="ts">
	import { Edit2, Trash2 } from '@lucide/svelte';
	import Tooltip from '$lib/components/ui/Tooltip.svelte';

	interface Props {
		onEdit?               : () => void;
		onDelete?             : () => void;
		editTooltip?          : string;
		deleteTooltip?        : string;
		isEditDisabled?       : boolean;
		isDeleteDisabled?     : boolean;
		editDisabledReason?   : string;
		deleteDisabledReason? : string;
		size?                 : 'xs' | 'sm' | 'md';
		variant?              : 'default' | 'overlay' | 'inline';
		class?                : string;
	}

	let {
		onEdit,
		onDelete,
		editTooltip = 'Editar',
		deleteTooltip = 'Eliminar',
		isEditDisabled = false,
		isDeleteDisabled = false,
		editDisabledReason,
		deleteDisabledReason,
		size = 'sm',
		variant = 'default',
		class: className = '',
	}: Props = $props();

	const sizeClasses = $derived.by<string>( (): string => {
		switch ( size ) {
			case 'xs':
				return 'w-6 h-6 p-0.5 rounded-lg';
			case 'md':
				return 'w-9 h-9 p-2 rounded-2xl';
			case 'sm':
			default:
				return 'w-8 h-8 p-1.5 rounded-xl';
		}
	});

	const iconSizeClasses = $derived.by<string>( (): string => {
		switch ( size ) {
			case 'xs':
				return 'w-3 h-3';
			case 'md':
				return 'w-4 h-4';
			case 'sm':
			default:
				return 'w-3.5 h-3.5';
		}
	});

	const editVariantClasses = $derived.by<string>( (): string => {
		switch ( variant ) {
			case 'overlay':
				return 'bg-black/60 hover:bg-rose-500 text-white shadow-lg backdrop-blur-md border border-white/10 active:scale-95';
			case 'inline':
				return 'text-secondary hover:text-rose-500 hover:bg-rose-500/10 transition-colors';
			case 'default':
			default:
				return 'bg-elevated hover:bg-rose-500/10 text-secondary hover:text-rose-500 border border-border hover:border-rose-500/30 shadow-sm transition-all active:scale-95';
		}
	});

	const deleteVariantClasses = $derived.by<string>( (): string => {
		switch ( variant ) {
			case 'overlay':
				return 'bg-black/60 hover:bg-rose-600 text-white shadow-lg backdrop-blur-md border border-white/10 active:scale-95';
			case 'inline':
				return 'text-secondary hover:text-rose-600 hover:bg-rose-500/10 transition-colors';
			case 'default':
			default:
				return 'bg-elevated hover:bg-rose-500/10 text-secondary hover:text-rose-500 border border-border hover:border-rose-500/30 shadow-sm transition-all active:scale-95';
		}
	});
</script>

<div class="inline-flex items-center gap-1.5 { className }">
	{#if ( onEdit )}
		{@const resolvedEditTip = isEditDisabled && editDisabledReason ? editDisabledReason : editTooltip}
		<Tooltip text={ resolvedEditTip }>
			<button
				type="button"
				onclick={ onEdit }
				disabled={ isEditDisabled }
				aria-label={ editTooltip }
				class="inline-flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent { sizeClasses } { editVariantClasses }"
			>
				<Edit2 class={ iconSizeClasses } />
			</button>
		</Tooltip>
	{/if}

	{#if ( onDelete )}
		{@const resolvedDeleteTip = isDeleteDisabled && deleteDisabledReason ? deleteDisabledReason : deleteTooltip}
		<Tooltip text={ resolvedDeleteTip }>
			<button
				type="button"
				onclick={ onDelete }
				disabled={ isDeleteDisabled }
				aria-label={ deleteTooltip }
				class="inline-flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent { sizeClasses } { deleteVariantClasses }"
			>
				<Trash2 class={ iconSizeClasses } />
			</button>
		</Tooltip>
	{/if}
</div>
