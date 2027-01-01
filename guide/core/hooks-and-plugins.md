---
title: Hooks and plugins
description: How to change WordPress behavior with actions and filters, and how to structure a plugin correctly.
covers: [hooks, actions, filters, plugins, plugin-structure, activation, i18n]
verified_against: "7.2"
updated: 2026-12-28
---

# Hooks and plugins

## Hooks are how you change WordPress

- **Action:** "something happened, run my code." `add_action( 'init', 'my_fn' );`
- **Filter:** "here's a value, return it changed." `add_filter( 'the_title', 'my_fn', 10, 2 );` A filter callback must always return a value.
- The third argument is **priority** (default 10, lower runs first). The fourth is how many arguments your callback accepts.
- Remove with `remove_action()` / `remove_filter()` using the same callback and priority.
- Find hooks: https://developer.wordpress.org/reference/hooks/

Common hooks: `init` (register things), `wp_enqueue_scripts` (front-end assets), `admin_enqueue_scripts`, `admin_menu`, `rest_api_init`, `save_post_{post_type}`, `template_redirect`, `the_content` (filter), `pre_get_posts`, `user_register`, `wp_login`.

## Minimal plugin

`wp-content/plugins/my-plugin/my-plugin.php`:

```php
<?php
/**
 * Plugin Name:       My Plugin
 * Description:       What it does, in one line.
 * Version:           0.1.0
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            Your Name
 * License:           GPL-2.0-or-later
 * Text Domain:       my-plugin
 */

defined( 'ABSPATH' ) || exit; // Block direct access.

define( 'MY_PLUGIN_VERSION', '0.1.0' );

require_once __DIR__ . '/includes/class-my-plugin.php';

register_activation_hook( __FILE__, array( 'My_Plugin', 'activate' ) );
register_deactivation_hook( __FILE__, array( 'My_Plugin', 'deactivate' ) );

add_action( 'plugins_loaded', array( 'My_Plugin', 'init' ) );
```

Optional header `Requires Plugins: <slug>` declares a dependency on other directory plugins (by slug).

## Structure that scales

```
my-plugin/
  my-plugin.php        bootstrap: header, constants, requires, hooks
  includes/            PHP classes (one job each)
  assets/              built JS/CSS
  src/                 JS source if you have a build step
  blocks/              custom blocks (block.json each)
  languages/
  tests/
  readme.txt           required for the plugin directory
  uninstall.php        remove the plugin's data on delete (only if the user expects that)
```

## Rules

- **Prefix everything** (functions, classes, options, hooks, post types, REST namespaces) with a unique prefix, or use a PHP namespace. Collisions break sites.
- **Activation:** create roles/capabilities, schedule cron, flush rewrite rules once. **Deactivation:** unschedule cron. **Uninstall:** delete data only in `uninstall.php`.
- **Enqueue assets** with `wp_enqueue_script()` / `wp_enqueue_style()`, never hard-coded tags. Use `'strategy' => 'defer'` for non-critical scripts.
- **Avoid jQuery in new code.** Core plans to move to jQuery 4, tentatively in 7.3. Fix any jQuery Migrate warnings in existing code now. [Dev note](https://make.wordpress.org/core/2026/11/17/preparing-for-jquery-4-with-wordpress-7-2/)
- **Translate strings:** `__( 'Text', 'my-plugin' )`, `esc_html__()`, `_n()` for plurals. JS: `@wordpress/i18n` and `wp_set_script_translations()`.
- **Ask permission, then act:** check `current_user_can()` before any privileged action. See [security.md](security.md).
- **Settings pages** use the Settings API (`register_setting()`, `add_settings_section()`, `add_settings_field()`), or a React page built with `@wordpress/components`.
- **Scaffold quickly:** `wp scaffold plugin my-plugin` (WP-CLI) or `npx @wordpress/create-block my-block` for a block plugin.

Go deeper: https://developer.wordpress.org/plugins/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-plugin-development](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-plugin-development/) · [wp-plugin-directory-guidelines](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-plugin-directory-guidelines/)
