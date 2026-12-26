---
title: Restaurant profile
description: What a restaurant, cafe or bar website needs - menu, hours, location, reservations, online ordering - with plugin requirements, questions to ask and a starter Blueprint.
covers: [sites, restaurant, cafe, bar, reservations, menu, online-ordering, local-business]
verified_against: "7.2"
updated: 2026-12-04
---

# Restaurant, café or bar

Visitors want four answers fast: **what's on the menu, when you're open, where you are, and how to book or order.** Everything else is secondary.

## Ask the person first

1. Do you take reservations? Through the website, a phone call, or an existing booking service?
2. Do you offer takeaway or delivery ordering online, and do you already use a delivery platform?
3. How often does the menu change, and who will update it?
4. One location or several?
5. Do you sell gift cards or host private events?
6. Which languages do your customers speak?

If they already use a booking or delivery service they're happy with, link to it or embed its widget instead of adding a plugin. One system for reservations is better than two.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Photo, one-line pitch, hours today, Book/Order buttons | Yes |
| Menu | Real text (not only a PDF), prices, dietary labels | Yes |
| Reservations | Booking form or link | If they book |
| Order online | An online ordering plugin, or a link to an ordering service | If they sell online |
| About | Story, chef, sourcing | Often |
| Contact & location | Address, map, phone, hours, parking, accessibility | Yes |
| Private events | Enquiry form | Often |

## Features

- **Must have:** hours (including holiday changes) on every page footer, tap-to-call phone link, address with map link, a mobile-first layout, a menu in HTML text so search engines and AI assistants can read it.
- **Often wanted:** reservations, online ordering, gift cards, newsletter sign-up, photo gallery, events listing.

## Content model

Pages are enough for a single menu. For large or frequently changing menus, a "menu item" post type with a "course" taxonomy (Starters, Mains, Desserts) and meta for price and dietary tags, displayed with the Query Loop block ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with large food photography. Put hours and the Book/Order button in the header or first screen. Patterns from https://wordpress.org/patterns/ for menus and hero sections.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Reservations | Party sizes and times, confirmation email, cancellations, export | Free or paid, outside booking service fees | "restaurant reservations", "table booking" |
| Online ordering | Pickup and delivery zones, menu options, opening hours | A commerce plugin or an ordering service, fees ([online-store.md](online-store.md)) | "online food ordering" |
| Forms (events and contact) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Search listing (if core isn't enough) | Titles and descriptions, Restaurant schema, menu and opening hours | Duplicate markup with the theme, which features are paid | "seo", "schema" |
| Translation | Every language needed, translated menus and URLs, a language switcher, hreflang tags | Human or machine translation, stored on the site or a service, cost | "multilingual", "translation" |

## Common mistakes

- Menu only as a PDF: slow on phones, invisible to search and AI assistants.
- Out-of-date hours. Make updating them a one-place edit (a synced pattern or the footer template part).
- Autoplaying video or giant images that make the site slow on mobile data.
- Booking forms that send email the restaurant never reads. Confirm where reservations go.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Hours, address and phone identical on the site and the Google Business Profile
- [ ] Test a reservation and an order end to end
- [ ] Menu readable on a phone in sunlight (contrast)
- [ ] Restaurant schema output checked with a structured data testing tool
- [ ] Site Language set; translations if needed

## Starter Blueprint

[blueprints/restaurant.json](blueprints/restaurant.json): no plugins. Sets the site name and permalinks, and creates Home (front page), Menu, Reservations (phone booking until a plugin is chosen), About and Contact pages with starter content. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
