---
title: Apps powered by WordPress
description: Why and how to use WordPress as the complete backend for an app that runs on phone, tablet, laptop and desktop, installs as a PWA, and can ship to the App Store and Google Play.
covers: [apps, pwa, backend, mobile, desktop, app-stores, decision]
verified_against: "7.2"
updated: 2026-12-04
---

# Apps powered by WordPress

WordPress can be the whole backend of an app: accounts, sign-in, permissions, data storage, an API, an admin dashboard and hosting. The app itself is a **plugin** that serves an **installable Progressive Web App (PWA)**. One codebase runs on phone, tablet, laptop and desktop, and can later be wrapped for the **iOS App Store** and **Google Play**.

## Why WordPress for an app backend

| An app needs | WordPress gives you |
|---|---|
| Accounts, sign-up, password reset | Core users and login |
| Permissions | Roles and capabilities |
| A database and data model | Post types, meta, custom tables ([core/data-model.md](../core/data-model.md)) |
| An API | REST API with schemas and validation ([core/apis.md](../core/apis.md)) |
| An admin panel for the owner | wp-admin, for free |
| Payments | A commerce or payment gateway plugin ([sites/online-store.md](../sites/online-store.md)) |
| Translations | Core i18n, translate.wordpress.org |
| Hosting, backups, scaling | Any WordPress host |
| Agent access | Abilities API + MCP Adapter |

You skip months of building sign-in, security and infrastructure, which is where hand-built apps most often have security holes.

## Good fits

Task and habit trackers, journals, CRMs and client portals, booking and scheduling tools, inventory and field-service apps, learning apps, community and membership apps, internal company tools, dashboards for devices (the device calls the WordPress API).

## First, should they build at all?

If one person wants a common tool for themselves (a habit tracker, a to-do list), an existing app may be quicker. Building their own makes sense when they want it customized, private, shared with others, connected to their business, or owned outright. Someone has to maintain custom code: say who, before building.

## Less suited

Real-time multiplayer, video calling, high-frequency sensor streams, heavy offline-first collaboration with complex conflict merging. WordPress can still handle accounts and content alongside a specialist service.

## The shape of the app

```
WordPress site
└── your app plugin
    ├── data: post types / custom tables
    ├── REST API: /wp-json/yourapp/v1/...
    ├── sign-in: WordPress accounts (+ SSO, passkeys)
    ├── app shell: /app/  (HTML, JS, CSS)
    ├── web app manifest + service worker  → installable PWA
    └── abilities / MCP → agents can use the app
Native wrappers (optional) → App Store, Google Play, desktop
```

## Read next, only what the current step needs

1. [architecture.md](architecture.md): the plugin, data, API and sync.
2. [auth.md](auth.md): sign-in choices.
3. [pwa.md](pwa.md): installable on every device.
4. [features.md](features.md): push notifications, offline, translation, encryption.
5. [app-stores.md](app-stores.md): App Store, Google Play and desktop.
6. [agent-ready.md](agent-ready.md): let agents and other apps use it.
7. [../core/shipping.md](../core/shipping.md): tier 2 (user data) is required for apps.
8. [troubleshooting.md](troubleshooting.md): when something silently does nothing. Read the five habits before writing app code.

Working starter: [../starters/starter-app/](../starters/starter-app/README.md).
