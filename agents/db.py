"""Supabase access for agents. Service role — RLS does not apply here.

Agents may only ever WRITE outward-facing effects as proposed_actions rows.
The airlock is a convention enforced by review: nothing in agents/ sends email,
hits client-facing APIs, or mutates rooms without an approved proposed_action.
"""

import os

from supabase import Client, create_client


def client() -> Client:
    return create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SERVICE_ROLE_KEY"])
