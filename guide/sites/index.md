---
title: Site catalog
description: Every common type of website, grouped, with links to profiles that list the usual pages, features, content model, plugin requirements and a starter Blueprint.
covers: [sites, catalog, site-types, blueprints]
verified_against: "7.2"
updated: 2026-12-25
---

# Site catalog

Find the closest type, read its profile, ask the person the profile's questions, then start from its Blueprint and customize. Profiles describe what most sites of that type need. They are a starting point, not a uniform result.

Every type links to a full profile with a Blueprint, or to a short variant section inside the closest profile (the link ends in `#`). For anything not listed, use the nearest profile, [core/](../skill.md#core-knowledge), and [intents.md](../intents.md).

## Personal

| Type | Profile |
|---|---|
| Portfolio of work | [portfolio.md](portfolio.md) |
| Family history | [family-history.md](family-history.md) |
| Personal site | [personal-site.md](personal-site.md) |
| Blog | [blog.md](blog.md) |
| Business card or link in bio | [personal-site.md#business-card-or-link-in-bio](personal-site.md#business-card-or-link-in-bio) |
| Biography or memorial | [family-history.md#biography-or-memorial](family-history.md#biography-or-memorial) |
| Résumé / CV | [personal-site.md#resume-or-cv](personal-site.md#resume-or-cv) |
| Wedding or event | [events.md#wedding-or-event](events.md#wedding-or-event) |

## Publishing

| Type | Profile |
|---|---|
| News site | [news-magazine.md](news-magazine.md) |
| Magazine or publication | [news-magazine.md](news-magazine.md) |
| Information or reference site | [reference.md](reference.md) |
| Newsletter | [newsletter.md](newsletter.md) |
| Podcast | [podcast.md](podcast.md) |
| Documentation or knowledge base | [reference.md](reference.md) |
| Recipes | [recipes.md](recipes.md) |

## Business

| Type | Profile |
|---|---|
| Restaurant, café or bar | [restaurant.md](restaurant.md) |
| Local services (trades, salons, studios) | [local-services.md](local-services.md) |
| Professional services (law, accounting, consulting) | [professional-services.md](professional-services.md) |
| Online store | [online-store.md](online-store.md) |
| Digital products | [online-store.md#digital-products](online-store.md#digital-products) |
| Appointment-based business | [appointments.md](appointments.md) |
| Hotel, B&B or rental | [hotel.md](hotel.md) |
| Real estate | [real-estate.md](real-estate.md) |
| Software product marketing site | [software-product.md](software-product.md) |

## Education

| Type | Profile |
|---|---|
| School | [school.md](school.md) |
| Online courses | [online-courses.md](online-courses.md) |
| Tutor or coach | [appointments.md#tutor-or-coach](appointments.md#tutor-or-coach) |

## Community and organizations

| Type | Profile |
|---|---|
| Nonprofit or charity | [nonprofit.md](nonprofit.md) |
| Faith community | [faith-community.md](faith-community.md) |
| Club or association | [membership-community.md#club-or-association](membership-community.md#club-or-association) |
| Events or conference | [events.md](events.md) |
| Membership community | [membership-community.md](membership-community.md) |
| Local government | [local-government.md](local-government.md) |

## Creative

| Type | Profile |
|---|---|
| Photographer | [portfolio.md#photographer](portfolio.md#photographer) |
| Musician or band | [musician.md](musician.md) |
| Artist or designer | [portfolio.md#artist-or-designer](portfolio.md#artist-or-designer) |
| Author | [author.md](author.md) |

## Apps

Not a site type: see [apps/overview.md](../apps/overview.md).

## Using a Blueprint

Each profile has a Blueprint in `blueprints/`. Start a persistent local copy in Playground (needs only Node.js 20.18+, no PHP or MySQL):

```bash
npx @wp-playground/cli@latest start --blueprint=sites/blueprints/restaurant.json
```

Run that once. To reopen the saved site, run `npx @wp-playground/cli@latest start` from the same folder. Running a Blueprint again adds its content on top of what's there, so add `--reset` to start over or switch Blueprints (this deletes the saved site).

Use `server` instead of `start` for a disposable preview that discards changes on exit, or open `https://playground.wordpress.net/#` followed by the Blueprint JSON. Blueprints install no plugins (except community projects such as bbPress). Each place a plugin belongs is marked "Plugin slot": choose one with [core/ecosystem.md](../core/ecosystem.md), install it, then replace the slot. To build the real site, apply the same steps on the person's host (WP-CLI, or the content and settings by hand). Format: [core/testing.md](../core/testing.md#blueprints).

For more designs, see the community [Blueprints Gallery](https://wordpress.github.io/blueprints/) ([as text](https://raw.githubusercontent.com/WordPress/blueprints/trunk/GALLERY.md)) and the [library in WordPress Studio](https://wordpress.studio/docs/blueprints/). Start with the profile's own Blueprint, and offer these when the person wants a different look. Check which themes and plugins one installs before using it for a real site.
