<script lang="ts">
	let {
		node
	}: { node: { items: { key: string; value: string; provenance?: string }[] } } = $props();
</script>

<dl>
	{#each node.items as item (item.key)}
		<div class="row">
			<dt>{item.key}</dt>
			<dd title={item.provenance ? `Source: “${item.provenance}”` : undefined}>
				{item.value}
				{#if item.provenance}<span class="mark" aria-label="has source">·</span>{/if}
			</dd>
		</div>
	{/each}
</dl>

<style>
	dl {
		margin: 0;
		display: grid;
		gap: 0.35rem;
	}
	.row {
		display: grid;
		grid-template-columns: minmax(7rem, 1fr) 2fr;
		gap: 1rem;
	}
	dt {
		color: var(--fg-muted);
		font-size: 0.85rem;
	}
	dd {
		margin: 0;
		font-size: 0.9rem;
	}
	.mark {
		color: var(--accent);
		margin-left: 0.3rem;
		cursor: help;
	}
</style>
