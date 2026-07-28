import { json, error } from '@sveltejs/kit';
import { serviceClient } from '$lib/server/supabase';
import type { RequestHandler } from './$types';

/**
 * The airlock's decision endpoint.
 * body: { decision: 'approved' | 'dismissed' }  → human judgment on a proposal
 * body: { answer: { id, value } }               → inline choice_chips answer,
 *                                                 merged into payload.answers
 * Execution of approved actions is the executor's job (Modal), not this route's.
 */
export const POST: RequestHandler = async ({ params, request }) => {
	const body = await request.json();
	const db = serviceClient();
	if (!db) return json({ ok: true, demo: true });

	if (body.decision === 'approved' || body.decision === 'dismissed') {
		const { data, error: err } = await db
			.from('proposed_actions')
			.update({ status: body.decision, decided_at: new Date().toISOString() })
			.eq('id', params.id)
			.eq('status', 'proposed')
			.select()
			.single();
		if (err) error(400, err.message);
		return json({ ok: true, action: data });
	}

	if (body.answer?.id !== undefined) {
		const { data: row, error: readErr } = await db
			.from('proposed_actions')
			.select('payload')
			.eq('id', params.id)
			.single();
		if (readErr) error(404, 'Action not found');
		const payload = row.payload ?? {};
		payload.answers = { ...(payload.answers ?? {}), [body.answer.id]: body.answer.value };
		const { error: writeErr } = await db
			.from('proposed_actions')
			.update({ payload })
			.eq('id', params.id);
		if (writeErr) error(400, writeErr.message);
		return json({ ok: true });
	}

	error(400, 'Unsupported body');
};
