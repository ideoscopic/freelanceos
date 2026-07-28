<script lang="ts">
	let { node }: { node: { quote: string; source: string } } = $props();
</script>

<figure>
	<blockquote>“{node.quote}”</blockquote>
	<figcaption>{node.source}</figcaption>
</figure>

<style>
	figure {
		margin: 0;
		padding: 0.6rem 0.9rem;
		border-left: 2px solid var(--accent);
		background: var(--bg-subtle);
		border-radius: 0 var(--radius) var(--radius) 0;
	}
	blockquote {
		margin: 0;
		font-size: 0.9rem;
		font-style: italic;
		line-height: 1.5;
	}
	figcaption {
		margin-top: 0.35rem;
		font-size: 0.75rem;
		color: var(--fg-muted);
	}
</style>
