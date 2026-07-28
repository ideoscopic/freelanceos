import { serviceClient } from '$lib/server/supabase';
import { demoActions, type QueueAction } from '$lib/demo';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const db = serviceClient();
	if (!db) return { demo: true, actions: demoActions as QueueAction[] };

	// Stage 0 is single-user via the service role; per-user auth is on the
	// roadmap and must land before any multi-user deploy.
	const { data } = await db
		.from('proposed_actions')
		.select('id, kind, title, summary, ui')
		.eq('status', 'proposed')
		.order('created_at', { ascending: false });

	return { demo: false, actions: (data ?? []) as QueueAction[] };
};
