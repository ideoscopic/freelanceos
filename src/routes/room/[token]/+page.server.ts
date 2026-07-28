import { error } from '@sveltejs/kit';
import { serviceClient } from '$lib/server/supabase';
import { demoRoom } from '$lib/demo';
import type { PageServerLoad } from './$types';

/**
 * Client-facing room, reached by capability token — no login, no account.
 * Rendered with clientSafe so owner-only components never reach the client.
 */
export const load: PageServerLoad = async ({ params }) => {
	const db = serviceClient();
	if (!db || params.token === 'demo') return { title: demoRoom.title, ui: demoRoom.ui };

	const { data: room } = await db
		.from('rooms')
		.select('id, title, ui')
		.eq('token', params.token)
		.single();
	if (!room) error(404, 'This room does not exist.');

	// Engagement signal: the client opened the room.
	await db.from('room_events').insert({ room_id: room.id, kind: 'view' });

	return { title: room.title, ui: room.ui };
};
