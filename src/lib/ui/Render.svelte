<script lang="ts">
	import type { UIEvent, UINodeT } from './schema';
	import { registry } from './registry';
	import Self from './Render.svelte';

	let {
		node,
		clientSafe = false,
		onuievent
	}: {
		node: UINodeT;
		/** true on public room pages — drops components not marked clientSafe */
		clientSafe?: boolean;
		onuievent?: (e: UIEvent) => void;
	} = $props();

	const entry = $derived(registry[node.type]);
	const hidden = $derived(!entry || (clientSafe && !entry.clientSafe));
</script>

{#if hidden}
	<!-- unknown node type, or not allowed in client context: render nothing -->
{:else if node.type === 'stack' || node.type === 'card'}
	{@const Container = entry.component}
	<Container {node} {onuievent}>
		{#each node.children as child, i (i)}
			<Self node={child} {clientSafe} {onuievent} />
		{/each}
	</Container>
{:else}
	{@const Leaf = entry.component}
	<Leaf {node} {onuievent} />
{/if}
