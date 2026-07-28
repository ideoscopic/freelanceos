<script lang="ts">
	import { page } from '$app/state';
	import Render from '$lib/ui/Render.svelte';
	import { parseUITree, type UIEvent } from '$lib/ui/schema';

	let { data } = $props();

	const tree = $derived(parseUITree(data.ui));

	function onuievent(e: UIEvent) {
		fetch(`/api/rooms/${page.params.token}/events`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ kind: e.type, payload: { id: e.id, value: e.payload } })
		});
	}
</script>

<svelte:head>
	<title>{data.title}</title>
</svelte:head>

<div class="room">
	<header>{data.title}</header>
	<main>
		{#if tree}
			<Render node={tree} clientSafe onuievent={onuievent} />
		{:else}
			<p class="empty">Nothing here yet — check back soon.</p>
		{/if}
	</main>
</div>

<style>
	.room {
		max-width: 38rem;
		margin: 0 auto;
		padding: 0 1.25rem 4rem;
	}
	header {
		padding: 1.4rem 0 2.2rem;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--fg-muted);
	}
	.empty {
		color: var(--fg-muted);
	}
</style>
