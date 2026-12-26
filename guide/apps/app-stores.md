---
title: App stores and desktop
description: Ship a WordPress-powered app to the iOS App Store, Google Play and desktop app stores - wrappers, requirements, review rules and costs.
covers: [apps, app-store, google-play, capacitor, twa, pwabuilder, desktop, native]
verified_against: "7.2"
updated: 2026-12-04
---

# App stores and desktop

Start as a PWA ([pwa.md](pwa.md)). Many apps never need a store. Go to the stores when people expect to find the app there, or you need native features.

## Options

| Route | What it is | Best for |
|---|---|---|
| **Capacitor** (https://capacitorjs.com/) | Wraps your web app in a native iOS and Android shell, with plugins for camera, push, biometrics, files, haptics | Both stores from one codebase, with native features |
| **Trusted Web Activity** (Android) | Packages the live PWA as an Android app. Generate with PWABuilder (https://www.pwabuilder.com/) or Bubblewrap | Google Play, minimal extra work |
| **PWABuilder** | Generates store packages from a PWA for Google Play, Microsoft Store, and an iOS project | Quick packages from an existing PWA |
| **Fully native client** (Swift, Kotlin, React Native, Flutter) | Separate app calling the WordPress REST API | Apps that need deep native UI or performance |

In all cases WordPress stays the backend. Native clients authenticate with OAuth or per-device tokens ([auth.md](auth.md)).

## Apple App Store

- Apple Developer Program membership (annual fee). A Mac with Xcode to build and submit.
- **Review rule that matters most:** Apple rejects apps that are only a website in a wrapper (App Review Guidelines, minimum functionality). Add real native value: push notifications, offline use, biometrics, widgets, share extensions, a native-feeling interface.
- Digital goods and subscriptions sold inside the app usually must use Apple's in-app purchase. Physical goods and services can use your own checkout (a commerce plugin on the site). Rules vary by region and change, so check the current guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apps that let people create accounts must also let them delete their account in the app. Build an account deletion endpoint. The [starter app](../starters/starter-app/README.md) has one, behind a password check and a second tap.
- Privacy "nutrition label" and a privacy policy URL are required.

## Google Play

- Google Play Console account (one-time fee). Identity verification.
- TWA route: prove you own the site with a Digital Asset Links file at `/.well-known/assetlinks.json` (serve it from WordPress or the web server).
- Data safety form, privacy policy, account deletion rules similar to Apple's.
- Testing tracks (internal → closed → production). New personal developer accounts must run a closed test with testers before going live.

## Desktop

- **Installed PWA** covers Windows, Mac, ChromeOS and Linux for most apps ([pwa.md](pwa.md)).
- **Microsoft Store:** PWABuilder package.
- **Mac App Store or deep OS access:** a native wrapper (Tauri or Electron) loading your app.

## Updates

Web code (PWA, TWA, or a Capacitor app that loads the live site) updates instantly. Native shell changes need a new store release and review. Keep app logic on the web side to keep releases fast.
