---
title: Security
description: The security rules every agent must follow when writing or reviewing WordPress code, plus how to harden a site.
covers: [security, sanitization, escaping, nonces, capabilities, sql-injection, xss, csrf, hardening, uploads]
verified_against: "7.2"
updated: 2026-12-29
---

# Security

## The five rules for every piece of code

1. **Check permission.** `current_user_can( 'edit_post', $post_id )` before anything privileged. Logged in is not the same as allowed.
2. **Verify intent (nonces).** Forms: `wp_nonce_field( 'myplugin_save' )` then `check_admin_referer( 'myplugin_save' )`. AJAX: `check_ajax_referer()`. REST: cookie-authenticated requests need `X-WP-Nonce` (`wp_rest`). Nonces prevent forged requests. They are not a permission check.
3. **Sanitize input** as it arrives: `sanitize_text_field()`, `sanitize_email()`, `sanitize_key()`, `absint()`, `esc_url_raw()`, `wp_kses_post()` for allowed HTML. Unslash superglobals first: `wp_unslash( $_POST['x'] )`.
4. **Escape output** at the moment you print it: `esc_html()`, `esc_attr()`, `esc_url()`, `esc_js()`, `wp_json_encode()`. Escape late, even data you saved yourself.

   Text from visitors or customers gets `esc_html()`. To keep some HTML, use `wp_kses()` with a short list of tags. `wp_kses_post()` filters, it doesn't escape: it allows `id`, `class` and `style`, so use it only for content from people trusted to write posts.
5. **Prepare SQL.** `$wpdb->prepare( "SELECT * FROM {$wpdb->prefix}mytable WHERE id = %d", $id )`. Never concatenate input into SQL. Prefer `WP_Query` and core APIs.

## Common mistakes agents make

- REST route with no `permission_callback`, or one that returns true for writes.
- Trusting `$_SERVER['HTTP_*']`, `$_GET`, cookies, or a user-supplied post ID or user ID.
- Echoing `$_GET` back into HTML (reflected XSS).
- Using `is_admin()` as a permission check. It only means "this is an admin page request".
- Storing API keys, secrets or tokens in code or in front-end JS. Use `wp-config.php` constants or environment variables. Don't call `wp_set_secret()` or `wp_get_secret()`: the Secrets API was announced for 7.2 but [removed before release](https://make.wordpress.org/core/2026/11/11/the-secrets-api-in-wordpress-7-2/).
- Allowing file uploads without type checks. Use `wp_handle_upload()` and `wp_check_filetype_and_ext()`. Never execute or include an uploaded file.
- `unserialize()` on user input. Use JSON.
- Remote requests with raw cURL. Use `wp_remote_get()` / `wp_safe_remote_get()` (the safe version blocks requests to internal addresses).
- Redirecting to a user-supplied URL. Use `wp_safe_redirect()`.

Every PHP file starts with `defined( 'ABSPATH' ) || exit;`.

## What updates itself (and what doesn't)

As of December 2026:

- **Core minor and security releases:** automatic by default since WordPress 3.7.
- **Core major releases:** automatic by default on new installs since WordPress 5.6 (older installs can opt in).
- **Plugins and themes:** auto-updates are **off by default**. Enable them under Plugins → Installed Plugins for plugins and Appearance → Themes → Theme Details for themes (or via `auto_update_plugin` / `auto_update_theme` filters). Since WordPress 6.6, a plugin auto-update that triggers a PHP fatal error rolls back automatically, though visual or logic bugs still need backups and checks.
- **Where the risk lives:** plugins accounted for 91% of WordPress vulnerabilities in 2025, themes 9%, and core a tiny fraction; 46% had no vendor patch at public disclosure (Patchstack, 2026).

Three habits keep most small sites safe: turn on plugin auto-updates, keep plugins few and actively maintained ([ecosystem.md](ecosystem.md)), and run tested backups. Auto-updates docs: https://wordpress.org/documentation/article/plugins-themes-auto-updates/.

## Harden the site

- Keep core, plugins and themes updated, with plugin auto-updates turned on where safe (see above).
- Remove plugins and themes you don't use.
- Strong unique passwords plus two-factor authentication ([Two Factor](https://wordpress.org/plugins/two-factor/)) for anyone who can publish.
- Least privilege: give Editor or Author, not Administrator.
- HTTPS everywhere.
- In production: `define( 'DISALLOW_FILE_EDIT', true );` disables the theme/plugin code editor. `WP_DEBUG_DISPLAY` false.
- Backups you have restored at least once.
- Choose plugins with recent updates and no open vulnerabilities ([ecosystem.md](ecosystem.md)).

## Reporting vulnerabilities

Core: https://hackerone.com/wordpress. Plugins: the plugin's own security contact, or the Plugins team via https://make.wordpress.org/plugins/.

Go deeper: https://developer.wordpress.org/apis/security/ · https://developer.wordpress.org/advanced-administration/security/hardening/

Coding skills (step-by-step, from [WordPress/agent-skills](../skill.md#coding-skills)): [wp-plugin-development](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-plugin-development/) · [wp-rest-api](https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-rest-api/)
