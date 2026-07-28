<script lang="ts">
	let { node }: { node: { variant?: 'title' | 'body' | 'label' | 'muted'; content: string } } =
		$props();

	const variant = $derived(node.variant ?? 'body');
</script>

{#if variant === 'title'}
	<h2 class="title">{node.content}</h2>
{:else}
	<p class={variant}>{node.content}</p>
{/if}

<style>
	.title {
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		margin: 0;
	}
	.body {
		margin: 0;
		line-height: 1.55;
	}
	.label {
		margin: 0;
		font-size: 0.72rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--fg-muted);
	}
	.muted {
		margin: 0;
		color: var(--fg-muted);
		line-height: 1.55;
		font-size: 0.9rem;
	}
</style>
