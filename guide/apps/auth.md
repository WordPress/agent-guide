---
title: App sign-in
description: Sign-in options for apps built on WordPress - cookies and nonces, application passwords, OAuth and SSO, passkeys and scoped tokens - and when to use each.
covers: [apps, authentication, sign-in, passkeys, oauth, sso, application-passwords, tokens]
verified_against: "7.2"
updated: 2026-12-23
---

# Sign-in for apps

## Pick by where the app runs

| App runs as | Use |
|---|---|
| PWA served by the same WordPress site | **WordPress login + cookie + REST nonce.** Simplest and most secure. No tokens stored in the app. |
| Native wrapper loading the same site (Capacitor with the site URL) | Same as above, the web view keeps the session cookie. |
| Separate front end, native app, or another domain | **OAuth 2** (via a plugin) or **Application Passwords** issued per device |
| Other servers, scripts, AI agents | Application Passwords, or your own **scoped tokens** |

## Making sign-in easy

- **Social / SSO:** "Sign in with Google" or "Sign in with WordPress.com" through an OAuth or OpenID Connect plugin. People don't need another password.
- **Passkeys:** phishing-resistant sign-in with Face ID, Touch ID or a security key, using the WebAuthn standard. Add with a passkey or two-factor plugin. Requires HTTPS. Check plugin health first ([../core/ecosystem.md](../core/ecosystem.md)).
- **Two-factor** for any account that can manage data: [Two Factor](https://wordpress.org/plugins/two-factor/).
- Keep the normal WordPress login as a fallback and for account recovery.

Since 7.2, WordPress emails the account owner when an application password is created. If your app creates one per device, tell people to expect the email.

## Scoped tokens (for integrations and agents)

If outside tools or agents will call your app's API, issue your own tokens instead of handing out full account access:

- Generate a long random token, show it once, store only a hash (`wp_hash_password()` or `hash_hmac()` with a secret).
- Give each token **scopes** (for example `books:read`, `books:write`) and check them in `permission_callback`.
- Let people see, name and revoke their tokens.
- Use a recognizable prefix (like `myapp_`) so leaked tokens are easy to detect.

## Rules

- HTTPS only.
- Keep app users out of wp-admin. Send people without a staff capability (for example `edit_posts`) to the app after login and logout (`login_redirect`, `wp_logout_url( $app_url )`), redirect them away from wp-admin on `admin_init` (but let `admin-ajax.php` and `admin-post.php` through), and hide the toolbar. Then give the app its own account screen: change password, export data, delete account. The starter shows the redirects.
- Never store passwords in the app or in local storage.
- Treat OAuth `state`, redirect URLs and callbacks strictly: exact-match allowed redirects, reject missing or invalid state.
- Test real sign-in providers by hand. Don't automate repeated logins against Google or other providers; they may block the account.
- Log out everywhere = destroy sessions (`WP_Session_Tokens::get_instance( $user_id )->destroy_all()`) and revoke tokens.

Go deeper: https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/
