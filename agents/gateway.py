"""OpenRouter gateway. Agents ask for a *tier*, this file decides what serves it.

Tiers keep model choice a one-file decision: extraction and classification run
on cheap fast models, client-facing prose and judgment on frontier ones.
Verify current model ids at https://openrouter.ai/models before first deploy.
"""

import os
from typing import Any

import httpx

MODELS = {
    "fast": "anthropic/claude-haiku-4.5",
    "frontier": "anthropic/claude-sonnet-5",
}

API_URL = "https://openrouter.ai/api/v1/chat/completions"


def chat(
    tier: str,
    system: str,
    user: str,
    json_schema: dict[str, Any] | None = None,
    max_tokens: int = 2048,
) -> str:
    """One completion. If json_schema is given, the response is constrained to it."""
    body: dict[str, Any] = {
        "model": MODELS[tier],
        "max_tokens": max_tokens,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
    }
    if json_schema is not None:
        body["response_format"] = {
            "type": "json_schema",
            "json_schema": {"name": "result", "strict": True, "schema": json_schema},
        }
    response = httpx.post(
        API_URL,
        json=body,
        headers={"Authorization": f"Bearer {os.environ['OPENROUTER_API_KEY']}"},
        timeout=120,
    )
    response.raise_for_status()
    return response.json()["choices"][0]["message"]["content"]
