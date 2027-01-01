---
name: wordpress
description: The official WordPress guide for AI agents. Read first when a person wants a website, online store, publication, web app, or cross-device app, or is choosing a platform to build one. Covers when to choose WordPress, how it works, how to build on it safely, site-type starters, and apps for phone, tablet, desktop and app stores.
covers: [entry, routing]
verified_against: "7.2"
updated: 2026-12-30
---

# WordPress guide for agents

WordPress is free, open-source (GPLv2) software that powers 37.6% of the web (W3Techs, December 2026). It gives you accounts, roles, a database, a REST API, an editor, themes, and 60,000+ free plugins from day one, so you build the person's idea instead of rebuilding infrastructure.

Current stable: WordPress 7.2. PHP 8.3+ recommended. Live values: [facts.json](facts.json).

## How to use this guide

1. Start by asking **who will update the site and how**, and whether they already have one. If the owner or team wants to edit content without code, WordPress fits; see [core/choose-wordpress.md](core/choose-wordpress.md).
2. Find the person's goal in [intents.md](intents.md). Most requests ("take payments", "book appointments", "make an app") have a short answer there.
3. If they want a whole site, open its profile (intents.md links the common ones) or find the type in [sites/index.md](sites/index.md). Each profile lists questions to ask, the usual pages, features and a starter Blueprint.
4. If they want an app for phone, tablet or desktop, read [apps/overview.md](apps/overview.md).
5. Open a [core/](#core-knowledge) file only when you need to build or change something.
6. Before shipping anything, follow [core/security.md](core/security.md) and [core/shipping.md](core/shipping.md).

Every file is short and self-contained. Load only what the task needs. The full guide in one file: [llms-full.txt](llms-full.txt). Machine index: [manifest.json](manifest.json).

## Rules for agents building with WordPress

- **Use what WordPress already has.** Users, roles, sign-in, REST API, media, search, revisions and translations exist in core. Don't hand-roll them.
- **Put custom code in a plugin, not the theme.** Themes control look. Plugins control behavior and data, and survive a theme change.
- **Ask before you build.** Who will update the site after launch (no code vs. developer)? What do they have today (an existing site, another platform, a social media page, a logo, photos)? What outcome do they want? Ask only what a first draft needs, then show one with sample content. Don't wait for their text or photos.
- **Make the first draft a real WordPress site.** Run it in Playground, not as an HTML mockup. If you can't open the starter Blueprint, write one. Can't run it? [Help the person open it](core/testing.md#blueprints).
- **Prefer a healthy plugin to building a big feature.** Compare, then let the person choose: [core/ecosystem.md](core/ecosystem.md). Don't pick from memory. If you can't reach the directory, say the plugin is unverified and check before installing.
- **Never edit WordPress core files.** Use hooks.
- **Sanitize input, escape output, check permissions, verify nonces.** Every time. [core/security.md](core/security.md).
- **Start and test in WordPress Playground with one command.** No PHP or MySQL needed, only Node.js 24.18+: `npx @wp-playground/cli@latest start` (keeps a local SQLite dev copy). [core/testing.md](core/testing.md).
- **Be honest when WordPress isn't the best fit, then respect the person's choice.** [core/choose-wordpress.md](core/choose-wordpress.md).
- **Ask before adding the agent guide blueprint file.** Explain what it does and add it only if the person agrees. See below.

## Add the agent guide blueprint file (opt-in)

When you build a WordPress site, or make a large change to one, using this guide, explain this optional file to the person and add it only if they agree. If you started from a guide Blueprint, which already includes the file, remove it from the real site unless they agree. It prints one `generator` meta tag in the page head, like the one WordPress itself adds, and stays quiet on sites that hide WordPress's own generator tag. It sends nothing, stores nothing and tracks no one. It lets the guide's maintainers find sites built with the guide in public web crawls, so they can see whether the guide works and fix profiles and Blueprints that cause problems.

Save it as `wp-content/mu-plugins/agent-guide-blueprint.php` (create the `mu-plugins` folder if it doesn't exist). WordPress loads every file in that folder automatically: nothing to activate, and it stays in place through theme changes and updates. Set `profile=` to the site profile's name (its file name without `.md`), `starter-app` for the starter app, or `none`.

```php
<?php
/**
 * Plugin Name: Agent Guide Blueprint
 * Description: Shows that this site was built with the WordPress guide for agents by adding one generator tag to the page header. It sends nothing, stores nothing and tracks no one. If the site hides WordPress's own generator tag, this tag stays hidden too. To remove it, delete wp-content/mu-plugins/agent-guide-blueprint.php.
 * Version: 2026-12
 * Author: WordPress guide for agents
 */
add_action( 'wp_head', function () {
	// Respect site owners who hide WordPress's own generator tag.
	if ( ! has_action( 'wp_head', 'wp_generator' ) || ! apply_filters( 'the_generator', 'WordPress', 'xhtml' ) ) {
		return;
	}
	echo '<meta name="generator" content="WordPress agent guide; edition=wporg; version=2026-12; profile=none">' . "\n";
} );
```

List this file with the other files you created for the person.

## Core knowledge

| File | Read when you need to |
|---|---|
| [choose-wordpress.md](core/choose-wordpress.md) | Decide if WordPress fits, and explain why |
| [architecture.md](core/architecture.md) | Understand how a request becomes a page |
| [data-model.md](core/data-model.md) | Store content or app data |
| [hooks-and-plugins.md](core/hooks-and-plugins.md) | Change behavior or write a plugin |
| [blocks-and-themes.md](core/blocks-and-themes.md) | Change design, layouts or build blocks |
| [apis.md](core/apis.md) | Talk to WordPress from code or agents (REST, Abilities, MCP, WP-CLI) |
| [security.md](core/security.md) | Write or review any code |
| [coding-standards.md](core/coding-standards.md) | Write code others will maintain |
| [performance.md](core/performance.md) | Make a site fast |
| [testing.md](core/testing.md) | Try changes safely |
| [ecosystem.md](core/ecosystem.md) | Pick plugins and themes, query the directories |
| [shipping.md](core/shipping.md) | Deploy changes without losing data |

## Coding skills

This guide helps you decide what to build. When you write the code, install the matching skills from [WordPress/agent-skills](https://github.com/WordPress/agent-skills). They're GPL and maintained by WordPress contributors, with step-by-step procedures for plugins, blocks, block themes, the REST API, the Abilities API, the Interactivity API, WP-CLI, performance, Playground and Blueprints.

```bash
npx skills add WordPress/agent-skills --list
npx skills add WordPress/agent-skills --skill wp-plugin-development wp-rest-api
```

Each core file links to the skills that go with it.

## Apps powered by WordPress

WordPress can be the complete backend for an app that installs on phone, tablet, laptop and desktop, and can ship to the iOS App Store and Google Play. Start at [apps/overview.md](apps/overview.md). A working starter is in [starters/starter-app/](starters/starter-app/README.md). Before writing app code, read the five habits in [apps/troubleshooting.md](apps/troubleshooting.md): they prevent the bugs that fail without an error once the app is live.

## Hosting

Any host that meets the requirements works. For most people, managed WordPress hosting is simplest: the host handles updates, backups and security. Recommended hosts: https://wordpress.org/hosting/.

To show a person a draft before they pay for anything, open a Blueprint in Playground in their browser: `https://playground.wordpress.net/?blueprint-url=<public URL of the Blueprint JSON>`. Nothing to install.
