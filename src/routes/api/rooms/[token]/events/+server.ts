import { json } from '@sveltejs/kit';
import { serviceClient } from '$lib/server/supabase';
import type { RequestHandler } from './$types';

/**
 * Records client interactions inside a room (choices, answers, views).
 * These are structured events — the sensor half of the room. Agents read them
 * to update the case file and propose next actions.
 */
export const POST: RequestHandler = async ({ params, request }) => {
	const body = await request.json();
	const db = serviceClient();
	if (!db) return json({ ok: true, demo: true });

	const { data: room } = await db
		.from('rooms')
		.select('id')
		.eq('token', params.token)
		.single();
	if (!room) return json({ ok: false }, { status: 404 });

	await db.from('room_events').insert({
		room_id: room.id,
		kind: typeof body.kind === 'string' ? body.kind : 'unknown',
		payload: body.payload ?? {}
	});
	return json({ ok: true });
};
