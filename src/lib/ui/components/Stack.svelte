<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		node,
		children
	}: {
		node: { direction?: 'vertical' | 'horizontal'; gap?: 'sm' | 'md' | 'lg' };
		children?: Snippet;
	} = $props();
</script>

<div class="stack {node.direction ?? 'vertical'} gap-{node.gap ?? 'md'}">
	{@render children?.()}
</div>

<style>
	.stack {
		display: flex;
	}
	.vertical {
		flex-direction: column;
	}
	.horizontal {
		flex-direction: row;
		flex-wrap: wrap;
		align-items: center;
	}
	.gap-sm {
		gap: 0.4rem;
	}
	.gap-md {
		gap: 0.9rem;
	}
	.gap-lg {
		gap: 1.6rem;
	}
</style>
