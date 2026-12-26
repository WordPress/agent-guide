---
title: APIs
description: How code and AI agents talk to WordPress - REST API, authentication, custom endpoints, the Abilities API, the MCP Adapter and WP-CLI.
covers: [rest-api, authentication, application-passwords, abilities-api, mcp, wp-cli, headless]
verified_against: "7.2"
updated: 2026-12-23
---

# Talking to WordPress

## REST API

Every site exposes JSON at `/wp-json/`. The index at `/wp-json/` lists all routes, and `OPTIONS` on a route returns its schema.

Core routes (namespace `wp/v2`): `posts`, `pages`, `media`, `users`, `categories`, `tags`, `comments`, `settings`, `types`, `taxonomies`, `blocks`, `templates`, `global-styles`, `plugins`, `themes`, plus any post type registered with `show_in_rest`.

Useful parameters: `per_page` (max 100), `page`, `search`, `_fields=id,title` (smaller responses), `_embed`, `status`, `orderby`. Totals come back in `X-WP-Total` and `X-WP-TotalPages` headers.

## Authentication

| Client | Method |
|---|---|
| JavaScript on the same WordPress site (including a PWA it serves) | Logged-in cookie + nonce: send `X-WP-Nonce` from `wp_create_nonce( 'wp_rest' )` |
| Scripts, agents, other servers, native apps | **Application Passwords** (Users → Profile). HTTP Basic auth over HTTPS. Per-app, revocable. Since 7.2, creating one emails the account owner. |
| Third-party apps acting for many users | OAuth 2 via a plugin, or WordPress.com OAuth for WordPress.com sites |

Never put an administrator's real password or an application password in client-side code.

## Custom endpoints

```php
add_action( 'rest_api_init', function () {
	register_rest_route( 'myapp/v1', '/items', array(
		array(
			'methods'             => WP_REST_Server::READABLE,
			'callback'            => 'myapp_get_items',
			'permission_callback' => fn() => is_user_logged_in(),
		),
		array(
			'methods'             => WP_REST_Server::CREATABLE,
			'callback'            => 'myapp_create_item',
			'permission_callback' => fn() => current_user_can( 'edit_posts' ),
			'args'                => array(
				'title' => array( 'type' => 'string', 'required' => true, 'sanitize_callback' => 'sanitize_text_field' ),
			),
		),
	) );
} );
```

- **`permission_callback` is mandatory.** For truly public routes, use `'__return_true'` on purpose.
- Declare `args` with types so WordPress validates and sanitizes input for you.
- Return `rest_ensure_response( $data )` or a `WP_Error` with a `status`.
- Version your namespace (`myapp/v1`) so you can change it later without breaking clients.

## Abilities API (in core since 6.9)

A registry of things a site can do, each with a name, description, input and output schema, permission check and callback. Register with `wp_register_ability()`. AI tools, the REST API and the MCP Adapter can all discover and run registered abilities, so one definition serves every client. Use it to make a plugin's actions available to agents.

New in 7.2:

- **`required_capabilities`** lists capabilities every call needs, for example `array( 'edit_posts' )`. They're checked before `permission_callback`. Keep the callback when access also depends on the input (such as which post). You can leave it out only when the list covers everything and the plugin requires 7.2. [Dev note](https://make.wordpress.org/core/2026/11/19/abilities-api-updates-in-wordpress-7-2/)
- **Core abilities that read the site:** `core/content-query`, `core/users-query` and `core/settings-get` (needs `manage_options`). Core has none that write yet.
- **Your own post types and settings stay hidden** from those abilities until you register them, on `init`, with `'show_in_abilities' => true`. Never set it on a setting that holds a secret. [Dev note](https://make.wordpress.org/core/2026/11/24/core-abilities-for-content-users-and-settings-in-wordpress-7-2/)

## MCP Adapter

The official package that exposes WordPress abilities as Model Context Protocol tools, so agents like Claude can operate a site directly. https://github.com/WordPress/mcp-adapter · Introduction: https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/

## WP-CLI

Command line for everything: `wp core install`, `wp plugin install <slug> --activate`, `wp post create`, `wp option update`, `wp user create`, `wp db export`, `wp search-replace`, `wp scaffold`, `wp cron event run`. Best tool for agents with shell access. Docs: https://developer.wordpress.org/cli/commands/

## Headless

Keep WordPress for content, accounts and admin. Render the front end elsewhere (Next.js, Astro, a native app) through REST. You give up some editor previews and plugin front-end features, so choose headless for a reason, not by default.

Go deeper: https://developer.wordpress.org/rest-api/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-rest-api](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-rest-api/) · [wp-abilities-api](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-abilities-api/) · [wp-ability-development](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-ability-development/) · [wp-wpcli-and-ops](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-wpcli-and-ops/)
