<script lang="ts">
	import type { UIEvent } from '../schema';

	let {
		node,
		onuievent
	}: {
		node: {
			actions: {
				id: string;
				label: string;
				kind: 'approve' | 'dismiss' | 'custom';
				style?: 'primary' | 'ghost' | 'danger';
			}[];
		};
		onuievent?: (e: UIEvent) => void;
	} = $props();
</script>

<div class="bar">
	{#each node.actions as action (action.id)}
		<button
			class={action.style ?? 'ghost'}
			onclick={() => onuievent?.({ id: action.id, type: 'action', payload: { kind: action.kind } })}
		>
			{action.label}
		</button>
	{/each}
</div>

<style>
	.bar {
		display: flex;
		gap: 0.5rem;
	}
	button {
		font: inherit;
		font-size: 0.85rem;
		padding: 0.4rem 0.9rem;
		border-radius: var(--radius);
		border: 1px solid transparent;
		cursor: pointer;
		transition: opacity 120ms;
	}
	button:hover {
		opacity: 0.85;
	}
	.primary {
		background: var(--fg);
		color: var(--bg);
	}
	.ghost {
		background: transparent;
		color: var(--fg-muted);
		border-color: var(--border);
	}
	.danger {
		background: transparent;
		color: var(--danger);
		border-color: var(--danger);
	}
</style>
