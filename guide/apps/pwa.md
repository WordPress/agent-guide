---
title: Progressive Web Apps
description: Make a WordPress-powered app installable on phone, tablet, laptop and desktop - web app manifest, service worker, offline, install prompts, and iOS and desktop specifics.
covers: [apps, pwa, manifest, service-worker, offline, install, ios, android, desktop]
verified_against: "7.2"
updated: 2026-11-25
---

# Installable on every device (PWA)

A Progressive Web App is a website that can be installed like an app: its own icon, its own window, no browser bar, works offline. No app store needed, updates are instant.

## The three requirements

1. **HTTPS.**
2. **A web app manifest** linked from the app shell: `<link rel="manifest" href="/app/manifest.webmanifest">`
3. **A service worker** registered from the app: `navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' })`

## Manifest

```json
{
  "name": "My App",
  "short_name": "MyApp",
  "start_url": "/app/",
  "scope": "/app/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3858e9",
  "icons": [
    { "src": "/app/icons/192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/app/icons/512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/app/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

Serve it with `Content-Type: application/manifest+json`. Add `<link rel="apple-touch-icon" href="/app/icons/180.png">` for iOS.

## Service worker

- Cache the **app shell** (HTML, JS, CSS, icons) on install so the app opens offline.
- **Never cache REST API responses that contain private data in a shared way.** Fetch data network-first, keep the offline copy in IndexedDB.
- Put a version in the cache name (`myapp-v12`). Change it on every release and delete old caches on `activate`, or devices keep old code.
- Serve `sw.js` with `Content-Type: application/javascript` and `Cache-Control: no-cache`, and with no redirect. WordPress's canonical redirect adds a trailing slash to rewrite URLs like `/app/sw.js`, which silently breaks registration. Filter `redirect_canonical` for your routes.

## Installing, by platform

| Platform | How people install |
|---|---|
| Android (Chrome, Edge, Samsung) | Install prompt, or menu → Install app. You can show your own button using the `beforeinstallprompt` event. |
| iPhone and iPad | Safari → Share → Add to Home Screen. No automatic prompt, so show brief instructions. |
| Windows, ChromeOS, Linux | Chrome or Edge → install icon in the address bar. |
| Mac | Chrome or Edge install, or Safari → File → Add to Dock. |

## iOS specifics

- Web Push works only after the app is added to the Home Screen.
- Storage can be cleared by the system. Keep the server as the source of truth.
- No `beforeinstallprompt`. Detect `navigator.standalone` to know if the app is installed.
- Test on a real device.

## Checks

Chrome DevTools → Application panel shows manifest errors, service worker state and installability. Lighthouse reports PWA problems.

Go deeper: https://web.dev/explore/progressive-web-apps
