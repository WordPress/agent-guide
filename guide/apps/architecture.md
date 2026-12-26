---
title: App architecture
description: How to structure an app as a WordPress plugin - data, per-user ownership, REST API design, serving the app shell, and keeping devices in sync safely.
covers: [apps, architecture, rest-api, sync, offline, data-ownership, rewrite-rules, migrations]
verified_against: "7.2"
updated: 2026-11-25
---

# App architecture

## The app is a plugin

Everything lives in one plugin, so the app is portable: install it on any WordPress site and it works. The theme only affects marketing pages.

```
yourapp/
  yourapp.php            bootstrap, activation, upgrade routine
  includes/
    class-data.php       post types or tables, ownership rules
    class-rest.php       REST routes
    class-shell.php      serves /app/, manifest, service worker
  assets/                app.js, app.css, icons
  languages/
```

## Data

- **Per-user records** (a person's tasks, notes, entries): a non-public custom post type with `post_author` as the owner works well up to tens of thousands of rows per site. Set `'public' => false, 'show_ui' => false` so it never appears on the website.
- **High-volume records** (events, logs, readings): a custom table with a `user_id` column and indexes, created by a versioned upgrade routine ([core/data-model.md](../core/data-model.md)).
- **Per-user settings:** user meta.
- **Every read and write checks ownership.** Load the record, compare its owner with `get_current_user_id()`, and refuse if they differ. Never trust an ID the client sends.

## REST API design

- Own namespace with a version: `yourapp/v1`.
- Resource routes: `GET /books`, `POST /books`, `GET|PUT|PATCH|DELETE /books/{id}`.
- `permission_callback` on every route. Schema and `args` on every route.
- Return only the fields the client needs.
- **Client-generated IDs** (UUIDs) for new records make retries safe: sending the same create twice doesn't duplicate.
- Include `updated_at` on every record for sync.

## Serving the app shell

Serve the app at a clean path like `/app/` from the plugin:

- Add a rewrite rule (`add_rewrite_rule( '^app/?$', 'index.php?yourapp=shell', 'top' )`) and a query var, flush rewrites on activation.
- On `template_redirect`, if the query var is set: require login (`auth_redirect()`), print a minimal HTML shell, exit.
- Serve the manifest and service worker the same way, from paths under `/app/`, so the service worker's scope covers the app.
- Pass the REST URL and a `wp_rest` nonce into the page (`wp_add_inline_script` or a small JSON block).

## Sync across devices

The server is the source of truth. Devices keep a local copy for speed and offline use.

1. On load, show the local copy, then fetch changes from the server (`GET /books?since=<timestamp>`).
2. Queue local edits while offline. Send them when back online, oldest first.
3. Resolve conflicts with `updated_at`: newest wins, unless your app needs merging.
4. **Never replace a larger or newer data set with a smaller or older one silently.** An empty server response after an error, or a stale device, must not wipe data.
5. **Never let demo or starter data overwrite a signed-in user's real data.**
6. Keep fields you don't recognize when saving, so older app versions don't strip newer data.

## Versions and migrations

Store the data schema version in an option. On `plugins_loaded`, run each pending migration once, in order. Back up before deploying a migration. Bump the service worker's cache version whenever app files change, so devices get the new version. See [../core/shipping.md](../core/shipping.md), tier 2.
