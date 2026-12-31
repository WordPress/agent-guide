---
title: Performance
description: How to make WordPress sites and apps fast - caching layers, queries, assets, images and the tools to measure.
covers: [performance, caching, object-cache, transients, images, scripts, queries, core-web-vitals]
verified_against: "7.2"
updated: 2026-12-29
---

# Performance

## Biggest wins first

1. **Good hosting with page caching.** Serves most visitors a stored HTML page. Managed WordPress hosts include it. Otherwise a caching plugin.
2. **A persistent object cache** (Redis or Memcached) for logged-in users, stores and apps. Speeds up repeated database lookups.
3. **Fewer, better plugins.** Each active plugin adds code to every request. Measure with [Query Monitor](https://wordpress.org/plugins/query-monitor/).
4. **Right-sized images.** Core generates multiple sizes, `srcset` and lazy loading automatically. Upload sensible originals. WebP and AVIF are supported.
5. **A lean theme.** WordPress loads core block styles only for blocks on the page, in block themes and, since 6.9, in classic themes too.

## Code rules

- Never run a query inside a loop. Fetch once, then loop.
- On `WP_Query`, set `no_found_rows => true` when you don't need pagination, and `fields => 'ids'` when you only need IDs.
- Cache expensive results: `wp_cache_get()` / `wp_cache_set()` (object cache), or `set_transient()` for results that can expire.
- Keep autoloaded options small. Pass `false` for the autoload argument on large options you rarely read.
- Load scripts only where needed, with `'strategy' => 'defer'` or `'async'`.
- Don't call remote APIs during page render. Fetch in the background (cron or Action Scheduler) and cache.
- Index custom tables on the columns you filter by.

## Measure

- Core Web Vitals: PageSpeed Insights shows real-user data if the page has enough traffic. Lighthouse is a lab test: it measures LCP and CLS, but not INP.
- Site Health (Tools → Site Health) flags common problems.
- [Performance Lab](https://wordpress.org/plugins/performance-lab/) helps you find and install upcoming core performance features, each as its own plugin.

Go deeper: https://make.wordpress.org/performance/ · https://developer.wordpress.org/advanced-administration/performance/optimization/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-performance](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-performance/)
