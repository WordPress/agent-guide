---
title: Testing
description: How to try and test WordPress changes safely - Playground and Blueprints, local environments, debugging, unit tests.
covers: [testing, playground, blueprints, wp-env, phpunit, debugging, staging]
verified_against: "7.2"
updated: 2026-12-28
---

# Testing

## WordPress Playground (start here)

A full WordPress running in the browser or from the command line. No PHP or MySQL server needed: the CLI only requires **Node.js 20.18+** and runs on SQLite.

- Browser: https://playground.wordpress.net/
- One-command local site (persists your files and database between runs; add `--reset` to start fresh): `npx @wp-playground/cli@latest start`
- Disposable CLI server (discards changes on exit unless you mount a folder): `npx @wp-playground/cli@latest server --mount=./my-plugin:/wordpress/wp-content/plugins/my-plugin --login`
- If `start` can't write to the home folder, keep the site in a project folder instead. Create an empty folder, then run `npx @wp-playground/cli@latest server --mount-before-install=./my-site:/wordpress --login`. Add `--blueprint=site.json` on the first run only. Tell the person where the site is saved, and give them the command without the Blueprint to start it again.
- Choose versions: `--wp=7.2 --php=8.3`. Test the next release with `--wp=beta` or `--wp=nightly`.
- Local Playground sites are SQLite development copies; when ready to go live, deploy to a WordPress host ([shipping.md](shipping.md)).
- Docs: https://wordpress.github.io/wordpress-playground/

## Blueprints

A Blueprint is a JSON file that sets up a site in one go: WordPress and PHP versions, theme, plugins, content, settings. Run one in the browser (`https://playground.wordpress.net/#` + the JSON) or with the CLI (`--blueprint=site.json`).

```json
{
  "$schema": "https://playground.wordpress.net/blueprint-schema.json",
  "preferredVersions": { "php": "8.3", "wp": "latest" },
  "landingPage": "/",
  "login": true,
  "siteOptions": { "blogname": "My Site" },
  "steps": [
    { "step": "installPlugin", "pluginData": { "resource": "wordpress.org/plugins", "slug": "plugin-check" } },
    { "step": "runPHP", "code": "<?php require '/wordpress/wp-load.php'; wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'About', 'post_content' => '<!-- wp:paragraph --><p>Our story</p><!-- /wp:paragraph -->' ) );" }
  ]
}
```

Start the code in every `runPHP` step with `<?php require '/wordpress/wp-load.php';`. Without it, WordPress functions don't exist and the Blueprint fails.

If you set `permalink_structure` in `siteOptions`, end the step that creates your content with `flush_rewrite_rules();`. Without it, links to posts show the home page.

If you can't run Playground yourself, give the person the whole Blueprint in one code block. Tell them to open https://playground.wordpress.net/, choose **New**, then **Write a Blueprint**, replace the sample code with yours, and choose **Create Playground**. If they get an error, ask them to send it to you, then reply with the whole corrected Blueprint. Leave out `meta`: it's optional, and Playground rejects it without an author.

Site-type starters in this guide are Blueprints: [sites/index.md](../sites/index.md).

Before handing the site over, open it signed out and follow every menu link and one post link. Each must open its own page, not the home page or a 404.

## Local and staging

- **wp-env** (`npx @wordpress/env start`): Docker-based local WordPress, standard for plugin development and tests.
- **WordPress Studio** (https://wordpress.studio/): free, open-source desktop app for local sites. It can install the WordPress agent skills into each site.
- **Staging site:** a copy of production on your host. Test risky changes against real data there, never on the live site.

## Debugging

In `wp-config.php` for development:

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );     // writes wp-content/debug.log
define( 'WP_DEBUG_DISPLAY', false );
define( 'SCRIPT_DEBUG', true );
```

Since 7.2, `WP_DEBUG` is on by default when `WP_ENVIRONMENT_TYPE` is `local`, so notices show on screen unless you set these yourself. [Dev note](https://make.wordpress.org/core/2026/11/19/miscellaneous-developer-changes-in-wordpress-7-2/)

[Query Monitor](https://wordpress.org/plugins/query-monitor/) shows queries, hooks, errors and HTTP calls. To find a plugin conflict, reproduce it on staging or in Playground and turn plugins off one at a time, never on the live site.

## Automated tests

- PHP unit and integration tests: PHPUnit with the WordPress test suite. `wp scaffold plugin-tests my-plugin` sets it up.
- JS: `npx wp-scripts test-unit-js`. End-to-end: `@wordpress/e2e-test-utils-playwright`.
- Standards and Plugin Check: [coding-standards.md](coding-standards.md).

Go deeper: https://make.wordpress.org/core/handbook/testing/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-playground](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-playground/) · [blueprint](https://github.com/WordPress/agent-skills/tree/trunk/skills/blueprint/) · [wp-env](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-env/)
