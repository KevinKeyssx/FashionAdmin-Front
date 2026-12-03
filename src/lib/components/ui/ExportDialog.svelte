<script lang="ts">
	import {
		X,
		FileSpreadsheet,
		FileText,
		Download,
		Loader2,
		Monitor,
		Server,
	} from '@lucide/svelte';
	import toast from 'svelte-5-french-toast';
	import Button from '$lib/components/ui/Button.svelte';

	interface Props {
		open            : boolean;
		title?          : string;
		description?    : string;
		totalCurrent    : number;
		onclose         : () => void;
		onExportClient? : ( format: 'excel' | 'pdf' ) => Promise<void> | void;
		onExportServer  : ( format: 'excel' | 'pdf' ) => Promise<void> | void;
	}

	let {
		open,
		title = 'Exportar Reporte',
		description = 'Elige el formato y el origen de los datos a exportar.',
		totalCurrent,
		onclose,
		onExportClient,
		onExportServer,
	}: Props = $props();

	type ExportFormat = 'excel' | 'pdf';
	type ExportScope = 'client' | 'server';

	let selectedFormat = $state<ExportFormat>( 'excel' );
	let selectedScope = $state<ExportScope>( 'server' );
	let isExporting = $state<boolean>( false );

	$effect( () => {
		if ( open ) {
			selectedScope = onExportClient ? 'client' : 'server';
		}
	});

	const handleDownload = async (): Promise<void> => {
		isExporting = true;
		try {
			if ( selectedScope === 'client' && onExportClient ) {
				if ( totalCurrent === 0 ) {
					toast.error( 'No hay registros visibles en pantalla para exportar' );
					isExporting = false;
					return;
				}
				await onExportClient( selectedFormat );
				toast.success( 'Reporte descargado exitosamente' );
				onclose();
			} else {
				await onExportServer( selectedFormat );
				toast.success( 'Reporte del servidor descargado exitosamente' );
				onclose();
			}
		} catch ( error: unknown ) {
			const msg: string = error instanceof Error ? error.message : 'Error al exportar reporte';
			toast.error( msg );
		} finally {
			isExporting = false;
		}
	};
</script>

{#if ( open )}
	<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
		<div class="relative w-full max-w-md bg-elevated border border-border rounded-3xl p-6 shadow-2xl space-y-6">
			<!-- Header -->
			<div class="flex items-center justify-between pb-4 border-b border-border">
				<div class="space-y-0.5">
					<h3 class="font-display font-bold text-lg text-gold-500">
						{ title }
					</h3>
					<p class="text-xs text-secondary">
						{ description }
					</p>
				</div>
				<button
					type="button"
					onclick={ onclose }
					class="p-2 rounded-2xl bg-subtle text-secondary hover:text-primary transition-colors cursor-pointer"
				>
					<X class="w-4 h-4" />
				</button>
			</div>

			<!-- 1. Formato de Archivo -->
			<div class="space-y-2">
				<span class="text-xs font-semibold text-secondary uppercase tracking-wider block">
					1. Formato de Archivo
				</span>
				<div class="grid grid-cols-2 gap-3">
					<button
						type="button"
						onclick={ () => ( selectedFormat = 'excel' ) }
						class="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl border text-center transition-all cursor-pointer { selectedFormat === 'excel' ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-semibold shadow-inner' : 'border-border bg-subtle text-secondary hover:border-emerald-500/30' }"
					>
						<FileSpreadsheet class="w-6 h-6 text-emerald-500" />
						<div class="space-y-0.5">
							<span class="text-xs block">Excel (.xlsx)</span>
							<span class="text-[10px] text-secondary block">Tabular completo</span>
						</div>
					</button>

					<button
						type="button"
						onclick={ () => ( selectedFormat = 'pdf' ) }
						class="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl border text-center transition-all cursor-pointer { selectedFormat === 'pdf' ? 'border-rose-500/50 bg-rose-500/10 text-rose-400 font-semibold shadow-inner' : 'border-border bg-subtle text-secondary hover:border-rose-500/30' }"
					>
						<FileText class="w-6 h-6 text-rose-500" />
						<div class="space-y-0.5">
							<span class="text-xs block">PDF (.pdf)</span>
							<span class="text-[10px] text-secondary block">Diseño formal</span>
						</div>
					</button>
				</div>
			</div>

			<!-- 2. Alcance de Exportación -->
			<div class="space-y-2">
				<span class="text-xs font-semibold text-secondary uppercase tracking-wider block">
					2. Alcance de los Datos
				</span>
				<div class="grid grid-cols-2 gap-3">
					{#if ( onExportClient )}
						<button
							type="button"
							onclick={ () => ( selectedScope = 'client' ) }
							class="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl border text-center transition-all cursor-pointer { selectedScope === 'client' ? 'border-rose-500/50 bg-rose-500/10 text-rose-400 font-semibold shadow-inner' : 'border-border bg-subtle text-secondary hover:border-rose-500/30' }"
						>
							<Monitor class="w-5 h-5 text-rose-500" />
							<div class="space-y-0.5">
								<span class="text-xs block">Vista Actual</span>
								<span class="text-[10px] text-secondary block">({ totalCurrent } en pantalla)</span>
							</div>
						</button>
					{/if}

					<button
						type="button"
						onclick={ () => ( selectedScope = 'server' ) }
						class="flex flex-col items-center justify-center gap-2 p-3.5 rounded-2xl border text-center transition-all cursor-pointer { !onExportClient ? 'col-span-2' : '' } { selectedScope === 'server' ? 'border-rose-500/50 bg-rose-500/10 text-rose-400 font-semibold shadow-inner' : 'border-border bg-subtle text-secondary hover:border-rose-500/30' }"
					>
						<Server class="w-5 h-5 text-rose-500" />
						<div class="space-y-0.5">
							<span class="text-xs block">Servidor Central</span>
							<span class="text-[10px] text-secondary block">Con filtros aplicados</span>
						</div>
					</button>
				</div>
			</div>

			<!-- Actions -->
			<div class="flex items-center justify-end gap-3 pt-4 border-t border-border">
				<Button
					type="button"
					variant="ghost"
					size="md"
					disabled={ isExporting }
					onclick={ onclose }
				>
					Cancelar
				</Button>

				<Button
					type="button"
					variant="primary"
					size="md"
					disabled={ isExporting }
					onclick={ handleDownload }
					class="gap-2 shadow-lg shadow-rose-500/20 glow-rose"
				>
					{#if ( isExporting )}
						<Loader2 class="w-4 h-4 animate-spin" />
						<span>Generando...</span>
					{:else}
						<Download class="w-4 h-4" />
						<span>Descargar { selectedFormat.toUpperCase() }</span>
					{/if}
				</Button>
			</div>
		</div>
	</div>
{/if}
