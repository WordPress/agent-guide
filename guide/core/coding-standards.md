---
title: Coding standards
description: WordPress coding standards for PHP, JS, CSS, HTML and accessibility, and how to check code automatically.
covers: [coding-standards, phpcs, wpcs, eslint, accessibility, plugin-check, readme]
verified_against: "7.2"
updated: 2026-11-25
---

# Coding standards

Code that follows the WordPress standards is easier for the community, reviewers and other agents to read and trust.

## Check automatically

PHP, with PHP_CodeSniffer and the WordPress rules:

```bash
composer require --dev wp-coding-standards/wpcs dealerdirect/phpcodesniffer-composer-installer
vendor/bin/phpcs --standard=WordPress path/to/plugin
vendor/bin/phpcbf --standard=WordPress path/to/plugin   # auto-fix what it can
```

JavaScript and CSS, with `@wordpress/scripts`:

```bash
npx wp-scripts lint-js
npx wp-scripts lint-style
```

Plugins and themes: run [Plugin Check](https://wordpress.org/plugins/plugin-check/) (`wp plugin check my-plugin`). It runs the checks the plugin directory uses, including security and standards. Themes: the Theme Check plugin and the Theme Review requirements.

Run these in CI on every pull request ([shipping.md](shipping.md)).

## Key PHP conventions

- Tabs for indentation. Spaces inside parentheses: `if ( $x ) {`.
- `snake_case` functions and variables, `Class_Name` classes, `UPPER_CASE` constants.
- Yoda conditions are part of the standard: `if ( 'value' === $x )`.
- Strict comparisons (`===`). `in_array( $x, $list, true )`.
- Prefix or namespace everything ([hooks-and-plugins.md](hooks-and-plugins.md)).
- Doc blocks on functions and classes.
- Use WordPress APIs before PHP natives: `wp_remote_get()` not cURL, `WP_Filesystem` for file writes, `wp_date()` for dates.

## Accessibility (required, not optional)

WordPress aims for WCAG 2.2 AA. Use semantic HTML, labels on every form field, visible focus, keyboard access, alt text, sufficient contrast, and `wp.a11y.speak()` for dynamic updates. Prefer core components (`@wordpress/components`), which are already accessible.

## Directory requirements (plugins)

GPL-compatible licence, `readme.txt` in the directory format, no obfuscated code, no external calls or tracking without consent, no bundled copies of libraries WordPress already includes (jQuery, etc.). Guidelines: https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/

Go deeper: https://developer.wordpress.org/coding-standards/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-phpstan](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-phpstan/) · [wp-plugin-directory-guidelines](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-plugin-directory-guidelines/)
