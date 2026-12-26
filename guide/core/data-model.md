---
title: Data model
description: Where WordPress stores content, users, settings and app data - post types, taxonomies, meta, options and custom tables - and which to use when.
covers: [data-model, post-types, taxonomies, meta, options, database, custom-tables]
verified_against: "7.2"
updated: 2026-12-23
---

# Where data lives

## The core tables (default prefix `wp_`)

| Table | Holds |
|---|---|
| `posts` | Every "post type": posts, pages, attachments, revisions, menus, templates, and your custom types |
| `postmeta` | Key/value data attached to a post |
| `terms`, `term_taxonomy`, `term_relationships`, `termmeta` | Categories, tags and custom taxonomies |
| `users`, `usermeta` | Accounts and per-user data (roles, settings) |
| `options` | Site-wide settings |
| `comments`, `commentmeta` | Comments and their data |

Large plugins often keep their data in their own tables (orders, bookings, event dates). Use the plugin's API, not direct SQL.

## Choose the right place

| You need to store | Use | API |
|---|---|---|
| A kind of content (projects, recipes, people, products) | Custom post type | `register_post_type()` |
| A way to group content (cuisine, family branch, skill) | Custom taxonomy | `register_taxonomy()` |
| Extra fields on content (price, birth date) | Post meta | `register_post_meta()`, `get_post_meta()` |
| Per-user data (preferences, app settings) | User meta | `get_user_meta()`, `update_user_meta()` |
| A site setting | Option | `get_option()`, `update_option()`, Settings API |
| Cached data that can expire | Transient | `set_transient()`, `get_transient()` |
| High-volume rows queried in ways meta can't do well (logs, events, analytics) | Custom table | `dbDelta()` in an upgrade routine |

Rule of thumb: start with post types, taxonomies and meta. They get the admin UI, REST API, revisions, search and export for free. Add a custom table only when you need many rows or complex queries.

## Registering a post type (in a plugin, on `init`)

```php
add_action( 'init', function () {
	register_post_type( 'project', array(
		'label'        => __( 'Projects', 'my-plugin' ),
		'public'       => true,
		'show_in_rest' => true, // Needed for the block editor and REST API.
		'supports'     => array( 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ),
		'has_archive'  => true,
		'rewrite'      => array( 'slug' => 'projects' ),
	) );
	register_post_meta( 'project', 'client', array(
		'type'         => 'string',
		'single'       => true,
		'show_in_rest' => true,
		'sanitize_callback' => 'sanitize_text_field',
	) );
} );
```

After adding rewrite rules, flush them once (on plugin activation), never on every load.

Since 7.2, `/random/` redirects visitors to a random published post. A public post type with `has_archive` is included unless you register it with `'randomable' => false`. Private and password-protected posts are never picked. [Dev note](https://make.wordpress.org/core/2026/11/05/your-content-is-going-to-get-more-random/)

## Querying

Use `WP_Query` (or `get_posts()`) instead of raw SQL. Use `$wpdb` only for custom tables, always with `$wpdb->prepare()`.

```php
$q = new WP_Query( array( 'post_type' => 'project', 'posts_per_page' => 12, 'no_found_rows' => true ) );
```

## Custom tables safely

Create and change them in a versioned upgrade routine: store a schema version in an option, compare on `plugins_loaded`, run `dbDelta()` once per version. See [shipping.md](shipping.md).

Go deeper: https://developer.wordpress.org/plugins/post-types/ · https://developer.wordpress.org/plugins/metadata/
