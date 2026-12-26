---
title: App features
description: Push notifications, offline data, translation, encryption, background jobs and account deletion for WordPress-powered apps.
covers: [apps, push-notifications, web-push, offline, indexeddb, i18n, encryption, background-jobs, privacy]
verified_against: "7.2"
updated: 2026-11-25
---

# App features

## Push notifications (Web Push)

- Works on Android, desktop browsers, and iOS/iPadOS after the app is added to the Home Screen.
- Generate a **VAPID** key pair once. Keep the private key in `wp-config.php` or an environment variable.
- The app asks permission **after a user action** (a button), never on load. Subscribe with `pushManager.subscribe()` and send the subscription to your REST API. Store it in user meta or a table.
- Send from PHP with a Web Push library (for example `minishlink/web-push` via Composer), from a background job, not during a page request.
- **Keep private details off the lock screen.** Send "You have 2 reminders", not the reminder text, unless the person opts in.
- Remove subscriptions the push service reports as expired (HTTP 404/410).
- In a Capacitor app, use native push (APNs, FCM) through a Capacitor plugin instead.

## Offline data

- Store a local copy in **IndexedDB** (not localStorage, which is small and blocking).
- Queue edits while offline. Replay them in order when the `online` event fires.
- Follow the sync rules in [architecture.md](architecture.md): server is the source of truth, no silent overwrites by smaller or older data.

## Translation

- PHP strings: `__()`, `_e()`, `_n()` with your text domain.
- JS strings: `@wordpress/i18n` (`__()`, `sprintf()`), loaded with `wp_set_script_translations()`, or ship your own JSON dictionaries per locale for a standalone app shell.
- Keep one source dictionary and check every locale has the same keys and placeholders before shipping.
- Plugins in the directory get community translations through https://translate.wordpress.org/.
- Set `lang` and `dir` (right-to-left languages) on the app's `<html>`.

## Encryption for sensitive data

- HTTPS protects data in transit. The host protects data at rest.
- For very sensitive content (journals, health notes), consider **end-to-end encryption**: encrypt in the browser with the Web Crypto API, store only ciphertext in WordPress. The trade-off: the server can't search the content, and if the person loses their key and recovery code, the data is gone. Design recovery before launch.

## Background jobs

Send pushes, sync with other services and send email in the background: Action Scheduler (`as_enqueue_async_action()`), or WP-Cron backed by a real server cron.

## Account and data rights

- Let people export and delete their data. Hook into WordPress's personal data exporters and erasers (`wp_privacy_personal_data_exporters`, `wp_privacy_personal_data_erasers`).
- App stores require in-app account deletion ([app-stores.md](app-stores.md)).
- If app users are kept out of wp-admin ([auth.md](auth.md)), the app must offer everything the Profile page did: name, email (confirmed by a link to the new address), password, signing out other devices, data download and account deletion. The [starter](../starters/starter-app/README.md) has a working Account screen.
- Publish a privacy policy (Settings → Privacy).
