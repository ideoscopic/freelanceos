<script lang="ts">
	import type { Snippet } from 'svelte';

	let { node, children }: { node: { title?: string }; children?: Snippet } = $props();
</script>

<section class="card">
	{#if node.title}
		<header>{node.title}</header>
	{/if}
	<div class="content">
		{@render children?.()}
	</div>
</section>

<style>
	.card {
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg);
		overflow: hidden;
	}
	header {
		padding: 0.65rem 1rem;
		border-bottom: 1px solid var(--border);
		font-size: 0.85rem;
		font-weight: 600;
	}
	.content {
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
</style>
