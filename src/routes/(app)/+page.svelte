<script lang="ts">
	import Render from '$lib/ui/Render.svelte';
	import { parseUITree, type UIEvent } from '$lib/ui/schema';

	let { data } = $props();

	// Local optimistic removals over the loaded queue — survives data reloads.
	let removed = $state<string[]>([]);
	const actions = $derived(data.actions.filter((a) => !removed.includes(a.id)));
	let selected = $state(0);

	async function decide(index: number, decision: 'approved' | 'dismissed') {
		const action = actions[index];
		if (!action) return;
		removed = [...removed, action.id];
		if (selected >= actions.length) selected = Math.max(0, actions.length - 1);
		await fetch(`/api/actions/${action.id}`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ decision })
		});
	}

	function handle(index: number, e: UIEvent) {
		if (e.type === 'action') {
			const kind = (e.payload as { kind: string }).kind;
			if (kind === 'approve') decide(index, 'approved');
			else if (kind === 'dismiss') decide(index, 'dismissed');
			// 'custom' actions (edit …) land in later stages
		} else if (e.type === 'choice') {
			fetch(`/api/actions/${actions[index].id}`, {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ answer: { id: e.id, value: e.payload } })
			});
		}
	}

	function onkeydown(ev: KeyboardEvent) {
		const target = ev.target as HTMLElement | null;
		if (
			ev.metaKey ||
			ev.ctrlKey ||
			(target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable))
		)
			return;
		if (ev.key === 'j' || ev.key === 'ArrowDown') {
			selected = Math.min(selected + 1, Math.max(actions.length - 1, 0));
			ev.preventDefault();
		} else if (ev.key === 'k' || ev.key === 'ArrowUp') {
			selected = Math.max(selected - 1, 0);
			ev.preventDefault();
		} else if (ev.key === 'Enter') {
			decide(selected, 'approved');
			ev.preventDefault();
		} else if (ev.key === 'x') {
			decide(selected, 'dismissed');
			ev.preventDefault();
		}
	}
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>Today — FreelanceOS</title>
</svelte:head>

{#if data.demo}
	<p class="demo-badge">Demo mode — no Supabase configured, showing seeded data.</p>
{/if}

{#if actions.length === 0}
	<div class="empty">
		<p>Queue is clear.</p>
		<p class="hint">Agents are watching — new proposals appear here.</p>
	</div>
{:else}
	<ol class="queue">
		{#each actions as action, i (action.id)}
			{@const tree = parseUITree(action.ui)}
			<li class="item" class:selected={i === selected} onfocusin={() => (selected = i)}>
				<div class="item-head">
					<span class="kind">{action.kind}</span>
					<h1>{action.title}</h1>
					{#if action.summary}<p class="summary">{action.summary}</p>{/if}
				</div>
				{#if tree}
					<Render node={tree} onuievent={(e) => handle(i, e)} />
				{/if}
			</li>
		{/each}
	</ol>
	<p class="keys">j / k navigate · ⏎ approve · x dismiss</p>
{/if}

<style>
	.demo-badge {
		font-size: 0.78rem;
		color: var(--fg-muted);
		margin: 0 0 1.2rem;
	}
	.queue {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 1.4rem;
	}
	.item {
		border: 1px solid var(--border);
		border-radius: calc(var(--radius) + 4px);
		background: var(--bg);
		padding: 1.1rem 1.25rem 1.25rem;
		transition: border-color 120ms;
	}
	.item.selected {
		border-color: var(--accent);
	}
	.item-head {
		margin-bottom: 1rem;
	}
	.kind {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--fg-muted);
	}
	h1 {
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		margin: 0.2rem 0 0.15rem;
	}
	.summary {
		margin: 0;
		font-size: 0.88rem;
		color: var(--fg-muted);
	}
	.empty {
		padding: 4rem 0;
		text-align: center;
	}
	.empty p {
		margin: 0.2rem 0;
	}
	.hint,
	.keys {
		color: var(--fg-muted);
		font-size: 0.8rem;
	}
	.keys {
		margin-top: 1.6rem;
		text-align: center;
	}
</style>
