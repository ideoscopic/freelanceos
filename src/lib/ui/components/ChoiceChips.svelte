<script lang="ts">
	import type { UIEvent } from '../schema';

	let {
		node,
		onuievent
	}: {
		node: {
			id: string;
			question: string;
			multi?: boolean;
			options: { value: string; label: string; description?: string }[];
		};
		onuievent?: (e: UIEvent) => void;
	} = $props();

	let selected = $state<string[]>([]);

	function pick(value: string) {
		if (node.multi) {
			selected = selected.includes(value)
				? selected.filter((v) => v !== value)
				: [...selected, value];
		} else {
			selected = [value];
		}
		onuievent?.({ id: node.id, type: 'choice', payload: node.multi ? selected : value });
	}
</script>

<div class="chips">
	<p class="question">{node.question}</p>
	<div class="options" role="group" aria-label={node.question}>
		{#each node.options as option (option.value)}
			<button
				class="chip"
				class:active={selected.includes(option.value)}
				title={option.description}
				onclick={() => pick(option.value)}
			>
				{option.label}
			</button>
		{/each}
	</div>
</div>

<style>
	.question {
		margin: 0 0 0.5rem;
		font-size: 0.9rem;
		font-weight: 500;
	}
	.options {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.chip {
		font: inherit;
		font-size: 0.85rem;
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--bg);
		color: var(--fg);
		cursor: pointer;
		transition: border-color 120ms, background 120ms;
	}
	.chip:hover {
		border-color: var(--fg-muted);
	}
	.chip.active {
		background: var(--fg);
		color: var(--bg);
		border-color: var(--fg);
	}
</style>
