import type { Component } from 'svelte';
import type { UINodeType } from './schema';

import Stack from './components/Stack.svelte';
import Card from './components/Card.svelte';
import TextBlock from './components/TextBlock.svelte';
import KeyValue from './components/KeyValue.svelte';
import ProvenanceQuote from './components/ProvenanceQuote.svelte';
import ChoiceChips from './components/ChoiceChips.svelte';
import ActionBar from './components/ActionBar.svelte';

export interface RegistryEntry {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	component: Component<any>;
	/** May this component render on public, client-facing room pages? */
	clientSafe: boolean;
}

/**
 * The component vocabulary. Everything an agent can put on screen is here.
 * clientSafe: false → the renderer drops the node in room (client-facing) context.
 */
export const registry: Record<UINodeType, RegistryEntry> = {
	stack: { component: Stack, clientSafe: true },
	card: { component: Card, clientSafe: true },
	text: { component: TextBlock, clientSafe: true },
	key_value: { component: KeyValue, clientSafe: true },
	choice_chips: { component: ChoiceChips, clientSafe: true },
	// Owner-side judgment surfaces — never shown to clients.
	action_bar: { component: ActionBar, clientSafe: false },
	provenance_quote: { component: ProvenanceQuote, clientSafe: false }
};
