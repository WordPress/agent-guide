---
title: When the app silently does nothing
description: Why WordPress-powered apps fail without an error (blocked popups, stripped PATCH and DELETE requests, expired nonces, cached pages, stale service workers) and the habits that prevent it. Symptom, cause and fix.
covers: [apps, troubleshooting, pwa, rest-api, service-worker, caching, nonce, debugging]
verified_against: "7.2"
updated: 2026-12-29
---

# When the app silently does nothing

The worst bugs in a web app give no error. The person taps a button, nothing happens, and nobody knows why. Most of these come from the environment the app runs in (a host, a firewall, a cache, an embed, an app wrapper), not from the app's own logic. So they often work on your machine and fail once the app is live.

## Five habits that prevent most of them

1. **Never use `alert()`, `confirm()` or `prompt()`.** Sandboxed frames (some embeds and previews) block them unless they set `allow-modals`. People can tick "don't let this site show dialogs". Some app wrappers don't support them. A blocked `confirm()` returns `false`, so the action silently never happens. Confirm inside the page instead, with a two-tap button, an undo message or a `<dialog>` element.
2. **Send PATCH and DELETE as POST with `X-HTTP-Method-Override`.** Some hosts, firewalls and proxies block these methods or drop their body. WordPress reads the header and routes the request correctly. `@wordpress/api-fetch` can do this for you.
3. **Show every failure, with the server's message.** On any non-2xx response, show WordPress's own reason: `data.params` holds the per-field reason for invalid fields, `message` the general one (for example, "rating must be between 0 (inclusive) and 5 (inclusive)"). Never swallow an error, and never label every failure "check your connection".
4. **Render from the server's response, not from what you sent.** After a save, redraw from the returned record. If the server ignored a field, the person sees it immediately instead of thinking it saved.
5. **Test where it will actually run.** Not just your local server: an installed PWA on a real iPhone and Android phone, the app-store wrapper, the production host (with its caching and firewall on), and Playground if you share demos there.

## Symptom → cause → fix

| Symptom | Likely cause | Fix |
|---|---|---|
| Delete or another confirmed action does nothing | `confirm()` blocked (sandboxed frame, wrapper, or the person turned dialogs off) | In-page confirmation (habit 1) |
| Edits "save" but don't stick, with no error | PATCH body dropped by a proxy, or a cached GET shows old data | Method override (habit 2). Send `nocache_headers()` on private routes |
| Edits fail with 405 or 403 on the live host but work locally | Host or firewall blocks PATCH, PUT or DELETE | Method override (habit 2) |
| Everything works, then fails after the tab has been open a day | The REST nonce expired (`rest_cookie_invalid_nonce`, 403) | On that error, fetch a fresh nonce from a small endpoint or reload the shell, then retry once |
| Logged-in person suddenly appears logged out to the API | Missing `X-WP-Nonce` header, so WordPress treats the cookie request as anonymous | Always send the nonce with cookie auth ([auth.md](auth.md)) |
| One person sees another person's page or nonce | A page cache or CDN cached the app shell | `nocache_headers()` on the shell, and exclude `/app/` and `/wp-json/` from caching plugins and the CDN |
| `/wp-json/...` returns 404 | Plain permalinks, or a security plugin disabled the REST API | Build URLs with `rest_url()` (falls back to `?rest_route=`). Allow your namespace in the security plugin |
| Old version keeps running after a deploy | The service worker serves cached files | Version the cache name and delete old caches on `activate` ([pwa.md](pwa.md)) |
| Offline mode or "Install" never works, and the console says the service worker script failed to fetch | WordPress redirected `sw.js` to `sw.js/` (trailing slash). Browsers refuse service workers behind any redirect | Return `false` from `redirect_canonical` for your app's routes, and check `curl -I` shows 200 with no `Location` |
| Offline mode or "Install" never appears | Not served over HTTPS, wrong `scope`, or missing manifest fields | [pwa.md](pwa.md) checks. Service workers need HTTPS (localhost is exempt) |
| Push notifications never arrive on iPhone | The app isn't installed to the home screen, or permission was asked without a tap | [features.md](features.md) |
| Works in the browser, broken in the app-store wrapper | The wrapper blocks dialogs, cookies or cross-origin requests | Habit 1, same-origin API calls, and test inside the wrapper ([app-stores.md](app-stores.md)) |
| App users land in wp-admin after signing in, or after logging out and back in | WordPress's default login redirect, and logout goes to the home page | `login_redirect` to the app for non-staff, `wp_logout_url( $app_url )`, redirect non-staff out of wp-admin ([auth.md](auth.md)) |
| Log out shows "Do you really want to log out?" | The logout URL was passed through JSON, so its nonce still reads `&amp;_wpnonce` (`wp_nonce_url()` HTML-escapes) | Use the link's decoded `href` in JavaScript, or `html_entity_decode()` it before `wp_json_encode()` |
| A second user sees the first user's data on a shared device | The offline copy survived logout | Key local data by user ID and wipe it on logout (the starter does both) |

## Finding the cause quickly

- **Browser devtools, Network tab:** did the request go out? What method, status and response body? A 200 response whose body doesn't include your change points to a dropped body or a cache.
- **Console tab:** JavaScript errors and blocked dialog warnings show here.
- **Server side:** turn on `WP_DEBUG_LOG` and check `wp-content/debug.log` ([../core/testing.md](../core/testing.md)). Query Monitor shows REST requests and PHP errors.
- **Service workers need a real browser:** embedded browser panes and playground.wordpress.net can't register your app's service worker. Test offline and install in Chrome, Safari or headless Chrome.
- **Compare environments:** if it works locally and fails live, suspect the host layer first (caching, firewall, CDN, security plugin), not the code.

The [starter app](../starters/starter-app/README.md) follows habits 1 to 4 in code. Copy its `api()` helper rather than writing a new one.
