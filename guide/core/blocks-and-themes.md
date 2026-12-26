---
title: Blocks and themes
description: Block themes, theme.json, templates, patterns, style variations and custom blocks - how the design layer of WordPress works.
covers: [blocks, block-themes, theme-json, patterns, templates, site-editor, custom-blocks, interactivity-api, block-bindings]
verified_against: "7.2"
updated: 2026-12-23
---

# Blocks and themes

Everything on a modern WordPress page is a **block**: paragraphs, images, navigation, query loops, headers. Block themes build whole sites from blocks, and the owner edits them visually in the **Site Editor** (Appearance → Editor).

## Use a block theme

Default choice: the current default theme (Ipsum, new in 7.2 and the first default not named after a year) or another block theme from https://wordpress.org/themes/tags/full-site-editing/. Classic PHP themes still work but don't get the Site Editor. On a site running Ipsum, run its `ipsum/get-design-guide` ability ([apis.md](apis.md)) before building pages: it returns the site's current colors, type, spacing and patterns.

## Block theme structure

```
my-theme/
  style.css         header comment (Theme Name, Version, Requires at least, License, Text Domain)
  theme.json        design system: colors, fonts, spacing, layout, block settings
  templates/        index.html (required), single.html, page.html, archive.html, 404.html, front-page.html
  parts/            header.html, footer.html (template parts)
  patterns/         *.php reusable block layouts, registered by file header
  styles/           *.json style variations (alternate palettes/fonts)
  functions.php     optional
```

Templates are block markup, for example:

```html
<!-- wp:template-part {"slug":"header"} /-->
<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group"><!-- wp:post-title /--><!-- wp:post-content /--></main>
<!-- /wp:group -->
<!-- wp:template-part {"slug":"footer"} /-->
```

## theme.json

One file defines the palette, typography, spacing scale, content width, and which controls editors see. Use `"version": 3`. Edits in the Site Editor are stored in the database as user styles and override the file.

Prefer changing design through theme.json and style variations over writing CSS. To adjust a theme you didn't write, make a **child theme** or use the Site Editor, so updates don't erase your changes.

## Patterns

Pre-built block layouts (hero, pricing table, menu, team grid). Sources: theme `patterns/` folder, the Pattern Directory (https://wordpress.org/patterns/), or **synced patterns** that update everywhere when edited. Patterns are the fastest way to give a site a professional starting point.

## Custom blocks

Build one only when no core block, pattern or block variation will do.

- Scaffold: `npx @wordpress/create-block@latest my-block` (add `--variant dynamic` for server-rendered).
- `block.json` declares name, attributes, supports, scripts and styles. Use `"apiVersion": 3`.
- **Static blocks** save HTML in the post. **Dynamic blocks** render with PHP (`render.php`), best when output depends on live data.
- Register with `register_block_type( __DIR__ . '/build/my-block' )`.

## Interactivity and live data

- **Interactivity API:** front-end interactivity (filters, tabs, carts, likes) declared in block markup with `data-wp-*` directives. Lighter than shipping your own framework. Changed in 7.2 ([dev note](https://make.wordpress.org/core/2026/11/17/changes-to-the-interactivity-api-in-wordpress-7-2/)):
  - Unique IDs on directives need three hyphens (`data-wp-on--click---my-id`). The old two-hyphen form no longer works, and event handlers written that way fail silently in production.
  - `data-wp-ignore` is gone, and `!` no longer negates a function. Negate derived state instead.
  - `data-wp-html` renders HTML from the store. It doesn't sanitize, so never pass it user input.
- **Block Bindings API:** connect core block attributes to data sources such as post meta, so a Heading or Image block shows a custom field without a custom block.

Go deeper: https://developer.wordpress.org/themes/ · https://developer.wordpress.org/block-editor/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-block-development](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-block-development/) · [wp-block-themes](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-block-themes/) · [wp-patterns](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-patterns/) · [wp-interactivity-api](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-interactivity-api/)
