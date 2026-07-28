"""Builders for generative UI trees.

Mirrors the vocabulary in src/lib/ui/schema.ts — that file is the source of
truth; when a component is added there, add its builder here. Agents compose
interfaces with these instead of hand-writing dicts, so trees stay valid.
"""

from typing import Any


def stack(*children: dict, direction: str = "vertical", gap: str = "md") -> dict:
    return {"type": "stack", "direction": direction, "gap": gap, "children": list(children)}


def card(*children: dict, title: str | None = None) -> dict:
    node: dict[str, Any] = {"type": "card", "children": list(children)}
    if title:
        node["title"] = title
    return node


def text(content: str, variant: str = "body") -> dict:
    return {"type": "text", "variant": variant, "content": content}


def key_value(items: list[dict]) -> dict:
    """items: [{key, value, provenance?}]"""
    return {"type": "key_value", "items": items}


def provenance_quote(quote: str, source: str) -> dict:
    return {"type": "provenance_quote", "quote": quote, "source": source}


def choice_chips(id: str, question: str, options: list[dict], multi: bool = False) -> dict:
    """options: [{value, label, description?}]"""
    return {"type": "choice_chips", "id": id, "question": question, "multi": multi, "options": options}


def action_bar(*actions: dict) -> dict:
    return {"type": "action_bar", "actions": list(actions)}


def action(id: str, label: str, kind: str = "custom", style: str = "ghost") -> dict:
    return {"id": id, "label": label, "kind": kind, "style": style}
