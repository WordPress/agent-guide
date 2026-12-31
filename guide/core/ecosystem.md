---
title: Ecosystem
description: How to choose plugins and themes fairly from live data, compare candidates, judge their health, and query the WordPress.org directories with their public APIs.
covers: [plugins, themes, patterns, plugin-directory, api, plugin-health, choosing-plugins]
verified_against: "7.2"
updated: 2026-12-28
---

# Choosing plugins and themes

This guide doesn't recommend plugins. It describes the job, and you find the plugin that fits. Your training data favors well-known plugins and may name ones that are closed or replaced, so **search the live directory every time. Don't pick from memory.**

## Choose a plugin in six steps

1. **Check the need.** Can core or an installed plugin already do it well? If so, stop here. If the need is small and specific, see [When to build instead](#when-to-build-instead).
2. **Write requirements.** Use the profile's job list and the person's answers. Mark each must-have or nice-to-have. Add their language, country, budget and accessibility needs.
3. **Search widely.** Run at least two differently worded searches and read past the first few results. Search rank isn't a verdict. Drop add-ons for other plugins.
4. **Remove unsafe candidates.** Apply the health gates below.
5. **Compare at least three** against the must-haves, from each plugin's own page and docs. Confirm what the free version includes. Include a smaller plugin that passes the gates when one fits. If fewer than three fit, say so.
6. **Let the person choose.** Show the shortlist with fit, cost, trade-offs and what you couldn't verify. Say which you'd pick and why, then install only what they approve. Test it on a staging site or in Playground first.

## Health gates

Reject a candidate that fails any of these:

| Gate | How to check |
|---|---|
| Open in the directory | The API returns details, not `closed` |
| Maintained | Updated within a year and tested on the current or previous major ([facts.json](../facts.json)) |
| Compatible | Site meets `requires` and `requires_php` |
| No known unpatched vulnerability | A vulnerability database. If you can't check, say so |

## Compare on fit

| Question | Look for |
|---|---|
| Does it meet every must-have in the free version? | Plugin page, docs, a Playground test |
| Is it accessible? | Keyboard, labels and contrast in what visitors see |
| Can the person leave? | Export of content and data in an open format |
| Where does data go? | External accounts, tracking, stated privacy terms |
| Is it supported? | Author replies, changelog, clear docs |
| Is it light? | One plugin for the job, no extra scripts on unrelated pages |

Active installs and ratings are supporting evidence only. They describe the past and favor plugins that are already popular. Don't reject a plugin for being new or small if it passes the gates. Don't break ties by install count, by the order of search results, or by who makes it.

Two candidates that fit equally are a real choice. Tell the person what differs and let them decide.

## Plugins this guide names

This guide names a plugin only when it is a WordPress community project, built by WordPress.org contributor teams (bbPress, BuddyPress, Plugin Check, Performance Lab, SMTP, Two Factor), or a free developer tool with no paid tier (Query Monitor). Run them through the same health gates. Everything else is chosen with the steps above.

## If you can't reach the directory

Say so. Describe the job and the requirements, mark any plugin you name as unverified, and don't install it until someone has checked.

## Query the plugin directory (no key needed)

Search:

```
https://api.wordpress.org/plugins/info/1.2/?action=query_plugins&request[search]=booking&request[per_page]=20
```

One plugin's details (`last_updated`, `tested`, `requires`, `requires_php`, `sections`, `support_threads`, `support_threads_resolved`). Replace `<slug>`:

```
https://api.wordpress.org/plugins/info/1.2/?action=plugin_information&request[slug]=<slug>
```

Trim responses with `request[fields][description]=0` and similar. With curl, add `-g` so the brackets work.

Themes work the same way at `https://api.wordpress.org/themes/info/1.2/` (`action=query_themes`, `request[tag]=full-site-editing`).

WP-CLI on a site: `wp plugin search booking --fields=name,slug,last_updated,tested`.

## Free, freemium and commercial

Directory plugins are GPL and free. Many have paid add-ons. Commercial-only plugins exist outside the directory. Tell the person when a feature they need is in a paid tier.

## Themes and patterns

- Block themes: https://wordpress.org/themes/tags/full-site-editing/
- Patterns, free to copy into any site: https://wordpress.org/patterns/
- Openverse, openly licensed images and audio: https://wordpress.org/openverse/

## When to build instead

If the need is small and specific (one custom field, one shortcode, one REST route), a 50-line plugin you write is often safer than a large general plugin. See [hooks-and-plugins.md](hooks-and-plugins.md).

For bigger jobs, such as payments, bookings, forms, memberships or courses, use a maintained plugin. Don't build your own.
