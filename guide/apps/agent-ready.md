---
title: Agent-ready apps
description: Let AI agents and other apps use a WordPress-powered app - public API, OpenAPI, abilities and MCP, webhooks and scoped tokens.
covers: [apps, agents, mcp, abilities-api, openapi, webhooks, integrations, tokens]
verified_against: "7.2"
updated: 2026-12-27
---

# Agent-ready apps

People increasingly ask an AI assistant to "add this to my list" or "book me in". Make your app usable by agents from the start.

## Four layers, add as needed

1. **A clean REST API** with schemas ([architecture.md](architecture.md)). Agents can already use it.
2. **Abilities.** Register each meaningful action ("add book", "list bookings") with `wp_register_ability()` on `wp_abilities_api_init` (after registering its category on `wp_abilities_api_categories_init`): clear name, description, input and output schema, permission check (`required_capabilities`, `permission_callback`, or both), `'public' => true` in `meta` (7.1+, with `show_in_rest` / `mcp.public` as per-channel overrides), and explicit `meta.annotations` (`readonly`, `destructive`, `idempotent`, which also determine the REST run HTTP method). See [../core/apis.md](../core/apis.md).
3. **MCP.** Install the separate MCP Adapter plugin/package to expose your abilities as Model Context Protocol tools. Since 0.6.0, its default server surfaces `meta.public => true` abilities unless `meta.mcp.public => false` opts out. https://github.com/WordPress/mcp-adapter
4. **Outbound events (webhooks).** Let people register a URL to be notified when something changes (`book.created`, `book.finished`). Send them from a background job with `wp_remote_post()`, sign each payload with an HMAC secret, retry with backoff, and log failures.

## Describe the API for machines

- Publish an **OpenAPI** document for your namespace (generate it from your route schemas).
- Publish short developer docs: what the app does, how to get a token, three example requests.
- Add your app's docs to the site's `llms.txt` so agents find them.

## Access control for agents

- Agents use **scoped tokens** or Application Passwords, never a person's password ([auth.md](auth.md)).
- Default to read-only scopes. Write and delete scopes are opt-in.
- Ask for human confirmation in the app's design for destructive actions (bulk delete, payments) even when called by an agent.
- Rate-limit token requests and log which token did what.

## External integrations

Common integrations are other task, calendar and CRM tools. Build each as an optional module that uses the same REST layer and webhooks, so the core app stays simple. For storing external service credentials, WordPress 7.0+ also includes a shared **Settings → Connectors** registry ([../core/apis.md](../core/apis.md#ai-client-and-connectors-in-core-since-70)).

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-abilities-audit](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-abilities-audit/) · [wp-abilities-verify](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-abilities-verify/) · [wp-ability-development](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-ability-development/)
