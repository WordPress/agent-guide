---
title: APIs
description: How code and AI agents talk to WordPress - REST API, authentication, custom endpoints, the Abilities API, the AI Client and Connectors, the MCP Adapter and WP-CLI.
covers: [rest-api, authentication, application-passwords, abilities-api, ai-client, connectors, mcp, wp-cli, headless]
verified_against: "7.2"
updated: 2026-12-29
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

A registry of things a site can do, each with a name, description, input and output schema, permission check and callback. AI tools, the REST API (`/wp-json/wp-abilities/v1/`) and the MCP Adapter can all discover and run registered abilities, so one definition serves every client.

```php
add_action( 'wp_abilities_api_categories_init', function () {
	wp_register_ability_category( 'myapp', array(
		'label'       => __( 'My App', 'myapp' ),
		'description' => __( 'Actions provided by My App.', 'myapp' ),
	) );
} );

add_action( 'wp_abilities_api_init', function () {
	wp_register_ability( 'myapp/get-item', array(
		'label'                 => __( 'Get item', 'myapp' ),
		'description'           => __( 'Reads one item the current user can access.', 'myapp' ),
		'category'              => 'myapp',
		'required_capabilities' => array( 'read' ),
		'input_schema'          => array( 'type' => 'integer', 'minimum' => 1 ),
		'output_schema'         => array( 'type' => 'object' ),
		'permission_callback'   => fn( $id ) => current_user_can( 'edit_post', $id ),
		'execute_callback'      => 'myapp_get_item_ability',
		'meta'                  => array(
			'public'      => true,
			'annotations' => array( 'readonly' => true, 'destructive' => false, 'idempotent' => true ),
		),
	) );
} );
```

- **Use the matching hooks.** Register categories on `wp_abilities_api_categories_init` and abilities on `wp_abilities_api_init`. Registering outside the right hook or naming an unregistered category silently returns `null` (the notice shows only under `WP_DEBUG`).
- **Exposure (`meta.public`, new in 7.1):** `'public' => true` marks an ability for external clients: it seeds `show_in_rest` and is inherited by the MCP Adapter (0.6.0+). Use `meta.show_in_rest` or `meta.mcp.public` to opt in or out per channel, and include `show_in_rest` alongside `public` if supporting 6.9 or 7.0. [Dev note](https://make.wordpress.org/core/2026/08/04/a-unified-public-exposure-flag-for-abilities-in-wordpress-7-1/)
- **Annotations set the HTTP method.** Always set `readonly`, `destructive` and `idempotent`. Core's REST run controller maps `readonly: true` to `GET`, `destructive: true` with `idempotent: true` to `DELETE`, and everything else to `POST` (sending the wrong method returns 405).

New in 7.2:

- **`required_capabilities`** lists capabilities every call needs, for example `array( 'edit_posts' )`. They're checked before `permission_callback`. Keep the callback when access also depends on the input (such as which post). You can leave it out only when the list covers everything and the plugin requires 7.2. [Dev note](https://make.wordpress.org/core/2026/11/19/abilities-api-updates-in-wordpress-7-2/)
- **Core abilities that read the site:** `core/content-query`, `core/users-query` and `core/settings-get` (needs `manage_options`). Core has none that write yet.
- **Your own post types and settings stay hidden** from those abilities until you register them, on `init`, with `'show_in_abilities' => true`. Never set it on a setting that holds a secret. [Dev note](https://make.wordpress.org/core/2026/11/24/core-abilities-for-content-users-and-settings-in-wordpress-7-2/)

## AI Client and Connectors (in core since 7.0)

Core includes a provider-agnostic PHP AI Client (`wp_ai_client_prompt()`, plus `wp_ai_client_embedding()` in 7.2) and a general external-service registry (**Settings → Connectors**, supporting API keys since 7.0 and `application_password` since 7.1). Use them instead of hardcoding vendor HTTP calls or building per-plugin API-key screens.

```php
$prompt = wp_ai_client_prompt( 'Summarize this post in two sentences: ' . $content );

if ( ! $prompt->is_supported_for_text_generation() ) {
	return new WP_Error( 'myapp_ai_unavailable', __( 'Configure an AI provider under Settings → Connectors.', 'myapp' ) );
}

$text = $prompt->generate_text();
if ( is_wp_error( $text ) ) {
	return $text;
}
```

- **No provider is bundled in core.** Site owners install a provider plugin and add credentials under **Settings → Connectors** (providers may be paid services). Check `is_supported_for_text_generation()` before showing AI UI; without a configured provider it returns `false` and generation returns a `WP_Error`.
- **Structured output:** pass a JSON Schema to `as_json_response( $schema )` before `generate_text()`, then decode the returned string with `json_decode()`.
- **Tool calling:** `using_abilities()` (7.0) declares abilities to the model; it does not run them. Run the returned calls with a resolver created from the same short list (see below).
- **Safety and cost:** call server-side only, gate every entry point with `current_user_can()`, rate-limit requests (the site owner pays per call), and treat model output as untrusted.
- **Privacy:** prompts, and any tool results you send back, go to an outside AI provider. Send only what the task needs, and tell the site owner what is sent and to whom.

Tool calling, with the abilities the model may run listed once:

```php
$allowed  = array( 'core/content-query' ); // In core since 7.2. List only what this feature needs.
$resolver = new WP_AI_Client_Ability_Function_Resolver( ...$allowed );

$result = wp_ai_client_prompt( $question )->using_abilities( ...$allowed )->generate_text_result();
if ( is_wp_error( $result ) ) {
	return $result;
}

$message = $result->toMessage();
if ( $resolver->has_ability_calls( $message ) ) {
	$tool_results = $resolver->execute_abilities( $message );
	// Next turn: pass the whole message list (question, $message, $tool_results) to wp_ai_client_prompt(). Cap the turns.
}
```

The resolver's list is the safety boundary: a call to any other ability returns an `ability_not_allowed` error instead of running. Allowed abilities still check the current user's permissions.

Dev notes: [AI Client (7.0)](https://make.wordpress.org/core/2026/03/24/introducing-the-ai-client-in-wordpress-7-0/) · [Connectors API (7.0)](https://make.wordpress.org/core/2026/03/18/introducing-the-connectors-api-in-wordpress-7-0/)

## MCP Adapter

The official separate plugin/package (not bundled in core) that exposes WordPress abilities as Model Context Protocol tools, so agents like Claude can operate a site directly. Since 0.6.0, its default server exposes abilities with `meta.public => true` unless `meta.mcp.public => false` opts out. https://github.com/WordPress/mcp-adapter · Introduction: https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/

## WP-CLI

Command line for everything: `wp core install`, `wp plugin install <slug> --activate`, `wp post create`, `wp option update`, `wp user create`, `wp db export`, `wp search-replace`, `wp scaffold`, `wp cron event run`. Best tool for agents with shell access. Docs: https://developer.wordpress.org/cli/commands/

## Headless

Keep WordPress for content, accounts and admin. Render the front end elsewhere (Next.js, Astro, a native app) through REST. You give up some editor previews and plugin front-end features, so choose headless for a reason, not by default.

Go deeper: https://developer.wordpress.org/rest-api/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-rest-api](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-rest-api/) · [wp-abilities-api](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-abilities-api/) · [wp-ability-development](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-ability-development/) · [wp-wpcli-and-ops](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-wpcli-and-ops/)
