---
title: Architecture
description: How WordPress is built - core, plugins and themes - and how a request becomes a page, with the main hooks in order.
covers: [architecture, request-lifecycle, hooks, multisite, file-structure]
verified_against: "7.2"
updated: 2026-12-31
---

# How WordPress is built

## Three layers

| Layer | Lives in | Role | Rule |
|---|---|---|---|
| Core | `wp-admin/`, `wp-includes/`, root files | The platform. Updated by WordPress releases. | Never edit. |
| Plugins | `wp-content/plugins/` | Behavior, data, features. | Custom logic goes here. |
| Themes | `wp-content/themes/` | Presentation: templates, styles, patterns. | Look only. |

Also in `wp-content/`: `uploads/` (media), `mu-plugins/` (must-use plugins, always loaded, no activation), `languages/`.

Configuration is in `wp-config.php`: database credentials, salts, `WP_DEBUG`, `WP_ENVIRONMENT_TYPE` (`local`, `development`, `staging`, `production`). Read the environment with `wp_get_environment_type()`.

The database is MySQL or MariaDB. See [data-model.md](data-model.md).

## How a front-end request becomes a page

1. `index.php` → `wp-blog-header.php` → `wp-load.php` → `wp-config.php` → `wp-settings.php`.
2. `wp-settings.php` loads core, then **must-use plugins** (`muplugins_loaded`), then **active plugins** (`plugins_loaded`), then the **theme's** `functions.php` (`after_setup_theme`).
3. `init` fires. Register post types, taxonomies, blocks, shortcodes and rewrite rules here. Then `wp_loaded`.
4. The URL is parsed into query variables (`parse_request`), and the main query runs (`pre_get_posts` lets you change it, `wp` fires after).
5. `template_redirect` fires. Redirects and custom responses go here.
6. The template loader picks a template from the **template hierarchy** (for block themes, `.html` files in `templates/`; for classic themes, `.php` files).
7. Blocks render. `wp_head` and `wp_footer` print scripts and styles you enqueued.
8. `shutdown` fires.

REST API requests (`/wp-json/...`) follow steps 1–3, then `rest_api_init`, then the matched route's callback. Admin pages fire `admin_init` and `admin_menu`. AJAX and cron have their own entry points (`admin-ajax.php`, `wp-cron.php`).

## Template hierarchy (most specific wins)

Single post: `single-{post-type}-{slug}` → `single-{post-type}` → `single` → `singular` → `index`.
Page: `page-{slug}` → `page-{id}` → `page` → `singular` → `index`.
Archive: `archive-{post-type}`, `category-{slug}`, `tag-{slug}`, `taxonomy-{tax}-{term}`, `author`, `date` → `archive` → `index`.
Also: `front-page`, `home` (blog index), `search`, `404`.

Reference: https://developer.wordpress.org/themes/basics/template-hierarchy/

## Multisite

One install, many sites sharing users and code. Enable with `WP_ALLOW_MULTISITE`. Use for networks of related sites (a university, a franchise). Most projects don't need it.

## Scheduled tasks

WP-Cron runs scheduled events when WordPress builds a page, so pages served from a cache usually don't trigger it. On busy, app or mostly cached sites, set up a real server cron that calls `wp-cron.php`, then turn off the page-load trigger (`DISABLE_WP_CRON`). For heavy background jobs, use a background job library such as Action Scheduler, which many plugins already include.

Go deeper: https://developer.wordpress.org/advanced-administration/
