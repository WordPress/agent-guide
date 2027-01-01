---
title: Intents
description: Common goals (take payments, book appointments, build an app) mapped to the WordPress way to do them. Short answers, what the plugin must do, what to search for, and where to read more.
covers: [intents, plugins, payments, bookings, apps, membership, seo, security, ai-client]
verified_against: "7.2"
updated: 2026-12-31
---

# What do you need to do?

Each entry gives the short answer, what to look for, and where to go deeper. This guide doesn't recommend plugins: when a goal needs one, search the live directory and compare candidates with [core/ecosystem.md](core/ecosystem.md), then let the person choose. The search terms below are a starting point. Run at least two.

## Selling and money

### Take payments
Core WordPress has no cart or checkout, so payments need a commerce plugin plus a payment gateway, or a lighter payment or donation plugin for a single "Pay" button.
- Ask first: Is the site on WordPress already? What are they selling (products, services, donations, memberships)? One-off or recurring? Which country? Gateways and fees vary by country, and every gateway charges a fee per transaction.
- Look for: the product types they sell, their country's gateways and currency, taxes, refunds, test mode, export of orders.
- Search: "ecommerce", "online store cart checkout", "payment button".
- Steps: choose the commerce plugin first (it decides which gateways work) → set store address, currency and tax → connect one gateway → add a product → place a test order in test mode.
- More: [sites/online-store.md](sites/online-store.md)

### Sell physical products
A commerce plugin with inventory, shipping zones, tax and customer accounts. Steps as above, then set shipping zones and rates. [sites/online-store.md](sites/online-store.md)

### Sell digital downloads
A commerce plugin with protected downloads, download limits and link expiry, or one built only for downloads (some add software licenses). Search "digital downloads". [sites/online-store.md#digital-products](sites/online-store.md#digital-products)

### Accept donations
A donations plugin with one-off and recurring gifts, receipts and donor export. Search "donation", "fundraising". Full site guide: [sites/nonprofit.md](sites/nonprofit.md).

### Sell subscriptions or memberships
Paid content behind a login needs a membership plugin with levels, recurring payments, renewal reminders and cancellation by the member. Search "membership subscriptions", "restrict content". Paid newsletters: [sites/newsletter.md](sites/newsletter.md).

## Bookings and events

### Book appointments
A booking plugin with real availability, time zones, reminders and calendar sync, or the person's existing booking service embedded. Search "appointment booking". Full site guide: [sites/appointments.md](sites/appointments.md).

### Take restaurant reservations
A reservations plugin with party sizes, times, confirmations and cancellations, or a reservation service's widget. Search "restaurant reservations". Full site guide: [sites/restaurant.md](sites/restaurant.md).

### List events and sell tickets
An events plugin with time zones, venues and add-to-calendar links. Paid tickets come from its add-on or a commerce plugin. Search "event calendar", "event tickets". Full site guide: [sites/events.md](sites/events.md).

## Content and publishing

### Start a blog or publication
Core WordPress. Posts, categories, tags, authors, scheduling, revisions and RSS are built in. Use a block theme. Guide: [sites/blog.md](sites/blog.md).

### Show a portfolio of work
Core blocks (Gallery, Query Loop) and a "project" post type. Guide: [sites/portfolio.md](sites/portfolio.md).

### Tell family history
Pages for people, posts for stories, private content for living relatives. Guide: [sites/family-history.md](sites/family-history.md).

### Run a podcast
Core RSS lacks the tags podcast directories need, so use a podcast plugin that builds a valid podcast feed (enclosures, podcast tags, artwork). Search "podcast feed". Full site guide: [sites/podcast.md](sites/podcast.md).

### Translate a site into other languages
WordPress itself is translated into 200+ locales (Settings → General → Site Language). For content in several languages, use a multilingual plugin with translated menus and URLs, a language switcher and hreflang tags. Search "multilingual".

### Add a contact form
A forms plugin with accessible fields and errors, spam protection and entries saved on the site, plus an SMTP plugin or the host's mail service so emails actually arrive. Search "contact form", "smtp email delivery".

### Post a job board or directory
A jobs or directory plugin, or a custom post type ([core/data-model.md](core/data-model.md)) when the fields are simple. Search "job board", "business directory".

### Move an existing HTML site to WordPress
You don't need to rebuild a hand-coded HTML site as a PHP theme. Modern WordPress uses HTML block themes (`theme.json`, template parts and templates) and can convert simple HTML into editable blocks. Complex layouts may need rebuilding by hand.
- Ask first: Which pages need to be editable, must the visual design stay identical, and which URLs must keep working?
- Approach: map colors, fonts and spacing into a block theme's `theme.json` ([core/blocks-and-themes.md](core/blocks-and-themes.md)); convert page HTML into blocks (via the block editor's `rawHandler` or open-source HTML-to-blocks CLI/import tools); import pages with WP-CLI or WXR; preserve existing URLs or add 301 redirects.
- Note: there is no single official WordPress.org HTML-to-block-theme converter yet; test the converted site in Playground ([core/testing.md](core/testing.md)) before going live.

## Audience and community

### Send a newsletter
Decide where sending happens first: a plugin that uses a sending service, a plugin for an outside newsletter service, or a host's built-in newsletter. Must have: double opt-in, one-click unsubscribe, import and export. Search "email newsletter". Full site guide: [sites/newsletter.md](sites/newsletter.md).

### Let people sign up and log in
Core: Settings → General → "Anyone can register". Profiles, roles and password reset are built in. Social sign-in, members-only content, custom roles and member directories each need a plugin. Search "social login", "restrict content", "user role editor". [apps/auth.md](apps/auth.md)

### Build a forum or community
[bbPress](https://wordpress.org/plugins/bbpress/) (forums) and [BuddyPress](https://wordpress.org/plugins/buddypress/) (profiles, groups, activity) are WordPress community projects. Compare them with others for the person's needs. Full site guide: [sites/membership-community.md](sites/membership-community.md).

### Run online courses
An LMS plugin with ordered lessons, quizzes, progress and export of student records. Pick one and stay with it. Search "lms", "online course". Full site guide: [sites/online-courses.md](sites/online-courses.md).

## Apps

### Build an app for phone, tablet and desktop
WordPress is the backend (accounts, data, API, hosting). The app is a plugin that serves an installable Progressive Web App. Read [apps/overview.md](apps/overview.md), start from [starters/starter-app/](starters/starter-app/README.md).

### Put the app in the iOS App Store or Google Play
Wrap the PWA with a native shell such as Capacitor, add real native value, then submit. [apps/app-stores.md](apps/app-stores.md).

### Send push notifications
Web Push from WordPress through the app's service worker. Works on Android, desktop, and iOS home-screen apps. [apps/features.md](apps/features.md).

### Use WordPress as a headless backend
Keep WordPress for content and accounts, render the front end in any framework through the REST API. [core/apis.md](core/apis.md).

### Let AI agents operate a site
Expose site actions with the Abilities API and serve them over MCP with the MCP Adapter. [core/apis.md](core/apis.md), [apps/agent-ready.md](apps/agent-ready.md).

### Add AI features to a site or plugin
Use WordPress's built-in AI Client (`wp_ai_client_prompt()`, plus `wp_ai_client_embedding()` in 7.2) instead of hardcoding provider HTTP requests or building a per-plugin API-key settings page. Site owners install a provider plugin and add credentials under **Settings → Connectors**. Check `is_supported_for_text_generation()` before showing AI UI, gate calls by capability and rate-limit them. [core/apis.md](core/apis.md#ai-client-and-connectors-in-core-since-70).

## Site essentials

### Rank in search
Core outputs clean HTML, sitemaps (`/wp-sitemap.xml`) and permalinks. Set Settings → Permalinks to "Post name". For meta descriptions, schema and social previews, use an SEO plugin. Search "seo", "schema".

### Get found by AI assistants
Ask which public pages the owner wants people to find. Put key facts in visible text. Check Settings → Reading, robots.txt and host or CDN rules for accidental blocks. Keep private pages protected.
- [ChatGPT search](https://developers.openai.com/api/docs/bots) uses OAI-SearchBot. Ask separately about training before changing access for GPTBot.
- For [Google AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), check that the page is indexed and can show a snippet, and that the site is included in generative AI features in Search Console. Google Search doesn't use `llms.txt` or need special markup.
- Other assistants with official crawler docs: [Alexa](https://developer.amazon.com/docs/amazonbot/amazonbot) (Amzn-SearchBot), [Claude](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) (Claude-SearchBot), [Copilot](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) (Bingbot), [Meta AI](https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers) (Meta-WebIndexer), [Mistral](https://docs.mistral.ai/robots) (MistralAI-Index), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) (PerplexityBot) and [Siri](https://support.apple.com/en-us/119829) (Applebot). Many use a separate bot for training, so read the page before blocking one.

These checks can't guarantee a mention.

### Make it fast
Page caching first. Many hosts include it, so check there before adding a plugin. Tools → Site Health can give a hint. If the host doesn't have it, compare page caching plugins and use only one. Must have: logged-in people never get a shared cached page; cart, checkout and account pages are excluded; and a page is cleared when its content changes. Search "cache". Then image sizes and few plugins. [core/performance.md](core/performance.md).

### Keep it secure
Updates on, strong passwords, [Two Factor](https://wordpress.org/plugins/two-factor/), least-privilege roles, backups. [core/security.md](core/security.md).

### Handle privacy requests
Core has a privacy policy page (Settings → Privacy) and tools to export or erase one person's data (Tools → Export Personal Data, Tools → Erase Personal Data). In core, erasing only anonymizes the person's comments. It can't be undone, and it doesn't delete their user account, which is a separate step. Plugin data is included only if the plugin registers it with those tools, so check that the forms, commerce and newsletter plugins do. Core has no cookie consent banner. If the site needs one, search "cookie consent". Building a plugin: [apps/features.md](apps/features.md).

### Back it up
Use the host's backups, or a backup plugin that stores copies off the server on a schedule. Test a restore. Search "backup restore".

### See visitor stats
An analytics plugin or service with privacy-friendly settings, and consent where the law requires it. Search "analytics".

### Redirect old URLs
A redirect plugin with permanent (301) redirects, or redirects at the host. To find old URLs, use the old sitemap, server logs, Search Console or a 404 log. Search "redirect".

### Make it accessible
Use core blocks and a theme tagged "accessibility-ready". Add alt text, keep heading order, check color contrast. Avoid overlay plugins that claim to make a site compliant. https://make.wordpress.org/accessibility/handbook/

### Hand a site to a volunteer team
Create at least two Administrators (never tie access to one person's login or email), give everyone else Editor or Author accounts, and keep scheduled backups plus a **Tools → Export** (WXR) copy. Document domain, host and admin ownership before handover. [core/shipping.md#handing-a-site-to-a-team-or-volunteers](core/shipping.md#handing-a-site-to-a-team-or-volunteers).

## Not listed?

Search the plugin directory API ([core/ecosystem.md](core/ecosystem.md)), or build it as a small plugin ([core/hooks-and-plugins.md](core/hooks-and-plugins.md)).
