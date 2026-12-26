---
title: Starter app plugin
description: A minimal, working reading-log app powered by WordPress - a private bookshelf per person, an ownership-checked REST API, and an installable offline-capable PWA at /app/. Start new apps from here.
covers: [apps, starter, pwa, rest-api, service-worker, plugin]
verified_against: "7.2"
updated: 2026-11-25
---

# Starter app plugin

A complete, small app you can copy and grow: a **reading log** where each signed-in person keeps a private bookshelf. It works on phone, tablet and desktop, installs as a PWA, and opens offline. The names are deliberately generic (`starter-app`, `/app/`) so you can rename them for your own app.

## What it shows

| File | Pattern |
|---|---|
| `starter-app.php` | App as a plugin · private post type for per-user data · versioned upgrade routine · REST routes with permission checks, schemas and ownership checks · client-generated IDs so retries don't duplicate · `/app/` served by rewrite rules, login required · manifest and service worker served under the app's scope · scripts enqueued with translations · app users (no `edit_posts`) land in `/app/` after login and logout and never see wp-admin or the toolbar |
| `includes/account.php` | Account API · current password required for risky changes · email change confirmed by link · sessions signed out on password change · data export · self-deletion for app users only · privacy exporter and eraser |
| `assets/app.js` | Account screen with `#account` routing · REST calls with the `wp_rest` nonce · PATCH and DELETE sent as POST with `X-HTTP-Method-Override` · WordPress's own error reason shown, expired sessions explained · in-page delete confirm (no `confirm()`) · offline copy keyed per user and wiped on logout · offline copy in IndexedDB · never replaces saved data with nothing after a failed request · user text rendered with `textContent` · iOS install hint |
| `assets/sw.js` | Versioned cache, old caches deleted on update · private API data never cached · network-first shell, cache-first assets |
| `assets/app.css` | Light and dark mode, safe-area insets for phones, visible focus |
| `blueprint.json` | Playground setup: permalinks, plugin active, opens `/app/` |

## Run it

```bash
npx @wp-playground/cli@latest server --mount=./starters/starter-app:/wordpress/wp-content/plugins/starter-app --blueprint=./starters/starter-app/blueprint.json
```

Open the printed URL and go to `/app/`. On a real site: zip the `starter-app` folder, upload it under Plugins → Add New → Upload, activate, visit `/app/`.

## API

All routes need a signed-in user and only touch that user's books. Other people's books return 404, never their contents.

| Method | Route | Body |
|---|---|---|
| GET | `/wp-json/starter-app/v1/books` | — |
| POST | `/wp-json/starter-app/v1/books` | `{ "id": "<uuid>", "title": "...", "author"?, "status"?, "rating"?, "note"? }` |
| PATCH | `/wp-json/starter-app/v1/books/<uuid>` | any subset of `title`, `author`, `status`, `rating`, `note` |
| DELETE | `/wp-json/starter-app/v1/books/<uuid>` | — |

| Field | Rule |
|---|---|
| `id` | Required on create. A UUID the client makes, so retrying a create returns the same book (200) instead of a duplicate. |
| `title` | Required on create. Text, 1 to 200 characters. |
| `author` | Optional text, up to 200 characters. |
| `status` | `want`, `reading` or `finished`. Default `want`. |
| `rating` | Whole number 0 to 5. Default 0, meaning not rated yet. |
| `note` | Optional text, up to 2000 characters. |

Invalid input returns 400. Titles and authors are stripped of HTML. Notes are stripped of HTML too, but keep line breaks.

### Account

App users never see wp-admin, so the app's **Account** screen (`/app/#account`) covers everything they'd otherwise need it for. Code: `includes/account.php`.

| Method | Route | What it does |
|---|---|---|
| GET | `/account` | Username, name, email, any pending email change, whether self-deletion is allowed |
| PATCH | `/account` | `{ "display_name" }` |
| POST | `/account/email` | `{ "email", "password" }`. Emails a link to the new address; the change happens only when it's opened (`/app/?confirm_email=KEY`, valid 24 hours). The old address is told when it changes. |
| POST | `/account/password` | `{ "password", "new_password" }` (8+ characters). Keeps this device signed in, signs out all others, emails a notice. The app then reloads for a fresh nonce. |
| DELETE | `/account/sessions` | Signs out every other device |
| GET | `/account/export` | All the person's data as JSON; the app saves it as a file |
| DELETE | `/account` | `{ "password" }`. Deletes the account and all books. App users only: staff accounts are refused (403) and managed in wp-admin |

Email, password and deletion all need the current password, so a borrowed, still-open session isn't enough. Forgotten passwords use WordPress's "Lost your password?" link on the login page. The books are also registered with **Tools → Export / Erase Personal Data**, so site owners can answer data requests the standard way.

## Make it yours

See "Adapt this starter" below for the full rename checklist. Also:

- Add PNG icons (180, 192, 512, plus a maskable 512) for iOS and stores, and list them in `manifest()`.
- Next steps from the guide: offline edit queue and push ([../../apps/features.md](../../apps/features.md)), sign-in options ([../../apps/auth.md](../../apps/auth.md)), abilities and MCP ([../../apps/agent-ready.md](../../apps/agent-ready.md)), store packaging ([../../apps/app-stores.md](../../apps/app-stores.md)).

## Adapt this starter

Turn the reading log into a different app without a second codebase.

**Rename checklist**

1. Plugin folder and main file (`starter-app/starter-app.php`), the `Plugin Name` header and the text domain.
2. PHP namespace `StarterApp` and the `starter_app` prefix.
3. REST namespace `starter-app/v1` (`REST_NS`) and the route name `books`.
4. Post type slug `starter_app_book` (`POST_TYPE`) and the meta keys `_starter_app_*`.
5. The DB version option `starter_app_db_version`.
6. Manifest name and short name in `manifest()`, and the page title in `render_shell()`.
7. The `/app/` path: the three rewrite rules in `register()`, `home_url( '/app/' )` in `manifest()` and `render_shell()`, and the `/app/` default in `assets/sw.js` and `blueprint.json`.

**Where each change lives**

| Change | File |
|---|---|
| Fields and validation | `book_args()` (the REST `args` schema), `register_post_meta()` in `register()`, `to_response()` and `save_fields()` |
| The screen | `assets/app.js` (`renderBook()`, the add form in `render_shell()`) and `assets/app.css` |
| Offline cache | `VERSION` in `starter-app.php`. `sw.js` takes its cache name from it. |

**Tests.** Edit `maintenance/tests/starter-app-test.blueprint.json` and the `expect` block in `maintenance/test-blueprints.mjs` for your new routes and fields. Keep these security tests exactly as they are: logged out gets 401, another user sees nothing and gets 404 on PATCH and DELETE, an idempotent retry returns the same record, and a bad UUID returns 400.

**Worked examples**

*Workout log*

| Field | Rule |
|---|---|
| `activity` | Text, required, up to 100 characters |
| `minutes` | Integer 1 to 600 |
| `date` | `YYYY-MM-DD` (use `format: date` in the schema) |
| `note` | Optional text |

Optionally add a weekly total to the GET response by summing `minutes` for the last 7 days in PHP.

*Recipe box*

| Field | Rule |
|---|---|
| `title` | Text, required |
| `ingredients` | Text, one per line, up to 4000 characters |
| `steps` | Text, up to 8000 characters |
| `servings` | Integer 1 to 100 |

Photos are a bigger job: they need media upload, size and type checks, and an ownership check on each file. Add them as a second step.

*Private journal*

| Field | Rule |
|---|---|
| `date` | `YYYY-MM-DD` |
| `mood` | Enum, for example `great`, `good`, `okay`, `low` |
| `entry` | Text, up to 10000 characters |

The ownership check matters most here. A journal is the most private data an app holds, so keep `find_own_book()` (rename it) on every route and never add a way to list other people's entries.

**Every time the fields change:** bump `DB_VERSION` and add a migration step in `maybe_upgrade()` if saved data needs converting, and bump `VERSION` so devices drop the old cached files.
