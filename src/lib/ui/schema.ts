import { z } from 'zod';

/**
 * The generative UI contract.
 *
 * Agents never emit HTML. They emit a typed UI tree over this fixed vocabulary,
 * validated here before anything renders. The composition is generated; the
 * design system is not. Adding a component = TS interface + zod schema here,
 * a Svelte component in ./components, a registry entry in ./registry.ts, a
 * builder in agents/ui.py, and a row in docs/DESIGN.md.
 */

// --- TS types (explicit, so recursion stays simple) -------------------------

export interface TextNodeT {
	type: 'text';
	variant?: 'title' | 'body' | 'label' | 'muted';
	content: string;
}

export interface KeyValueNodeT {
	type: 'key_value';
	items: { key: string; value: string; /** verbatim source phrase */ provenance?: string }[];
}

export interface ProvenanceQuoteNodeT {
	type: 'provenance_quote';
	quote: string;
	source: string;
}

export interface ChoiceChipsNodeT {
	type: 'choice_chips';
	/** stable id — answers are reported back keyed on this */
	id: string;
	question: string;
	multi?: boolean;
	options: { value: string; label: string; description?: string }[];
}

export interface ActionBarNodeT {
	type: 'action_bar';
	actions: {
		id: string;
		label: string;
		kind: 'approve' | 'dismiss' | 'custom';
		style?: 'primary' | 'ghost' | 'danger';
	}[];
}

export interface StackNodeT {
	type: 'stack';
	direction?: 'vertical' | 'horizontal';
	gap?: 'sm' | 'md' | 'lg';
	children: UINodeT[];
}

export interface CardNodeT {
	type: 'card';
	title?: string;
	children: UINodeT[];
}

export type UINodeT =
	| TextNodeT
	| KeyValueNodeT
	| ProvenanceQuoteNodeT
	| ChoiceChipsNodeT
	| ActionBarNodeT
	| StackNodeT
	| CardNodeT;

export type UINodeType = UINodeT['type'];

// --- zod schemas ------------------------------------------------------------

const TextNode = z.object({
	type: z.literal('text'),
	variant: z.enum(['title', 'body', 'label', 'muted']).optional(),
	content: z.string()
});

const KeyValueNode = z.object({
	type: z.literal('key_value'),
	items: z.array(
		z.object({ key: z.string(), value: z.string(), provenance: z.string().optional() })
	)
});

const ProvenanceQuoteNode = z.object({
	type: z.literal('provenance_quote'),
	quote: z.string(),
	source: z.string()
});

const ChoiceChipsNode = z.object({
	type: z.literal('choice_chips'),
	id: z.string(),
	question: z.string(),
	multi: z.boolean().optional(),
	options: z.array(
		z.object({ value: z.string(), label: z.string(), description: z.string().optional() })
	)
});

const ActionBarNode = z.object({
	type: z.literal('action_bar'),
	actions: z.array(
		z.object({
			id: z.string(),
			label: z.string(),
			kind: z.enum(['approve', 'dismiss', 'custom']),
			style: z.enum(['primary', 'ghost', 'danger']).optional()
		})
	)
});

const StackNode = z.object({
	type: z.literal('stack'),
	direction: z.enum(['vertical', 'horizontal']).optional(),
	gap: z.enum(['sm', 'md', 'lg']).optional(),
	children: z.array(z.lazy(() => UINode))
});

const CardNode = z.object({
	type: z.literal('card'),
	title: z.string().optional(),
	children: z.array(z.lazy(() => UINode))
});

export const UINode: z.ZodType<UINodeT> = z.union([
	TextNode,
	KeyValueNode,
	ProvenanceQuoteNode,
	ChoiceChipsNode,
	ActionBarNode,
	StackNode,
	CardNode
]);

/** Events flowing back out of rendered trees (chip picked, action clicked …). */
export interface UIEvent {
	/** node id (choice_chips) or action id (action_bar) */
	id: string;
	type: 'choice' | 'action';
	payload: unknown;
}

/** Parse an untrusted tree (from an agent or the DB). Returns null instead of throwing. */
export function parseUITree(input: unknown): UINodeT | null {
	const result = UINode.safeParse(input);
	return result.success ? result.data : null;
}
