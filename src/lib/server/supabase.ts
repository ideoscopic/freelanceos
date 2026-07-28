import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env as priv } from '$env/dynamic/private';
import { env as pub } from '$env/dynamic/public';

/**
 * Server-side Supabase client using the service role key.
 * Returns null when env is missing → the app runs in demo mode with seeded
 * data, so a collaborator can `npm run dev` with zero backend setup.
 *
 * Stage 0 runs single-user through server routes; real auth (Supabase Auth,
 * per-user sessions) is a Stage 0 roadmap item before any deploy.
 */
export function serviceClient(): SupabaseClient | null {
	const url = pub.PUBLIC_SUPABASE_URL;
	const key = priv.SUPABASE_SERVICE_ROLE_KEY;
	if (!url || !key) return null;
	return createClient(url, key, { auth: { persistSession: false } });
}
