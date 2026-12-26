---
title: Shipping safely
description: How to deploy WordPress changes without losing data, in three tiers - standard practice, apps with user data, and agents writing the code.
covers: [deployment, version-control, backups, staging, migrations, ci, rollback, agents, handover, volunteers]
verified_against: "7.2"
updated: 2026-12-24
---

# Shipping safely

Three tiers. Every project needs tier 1. Add tier 2 when real people's data is involved. Add tier 3 when AI agents write or deploy the code.

## Tier 1: Standard practice (every project)

- **Version control.** Custom code (plugins, child themes) lives in Git. One branch per change, merged through a pull request.
- **Never edit production directly.** Change code locally or on staging, test, then deploy.
- **Automatic checks on every pull request:** PHPCS with WordPress standards, Plugin Check, unit tests ([coding-standards.md](coding-standards.md), [testing.md](testing.md)).
- **Versioned releases.** Bump the plugin `Version`, keep a changelog, tag the release, so you can roll back to a known version.
- **Backups exist and have been restored at least once.** Host or plugin backups, on a schedule.
- **Deploy by a repeatable method** (Git-based deploy, CI, WP-CLI, or the host's tooling), not by hand-copying files.
- **After deploy, check the live site** (key pages load, forms submit, no PHP errors in the log).

## Tier 2: Apps and sites with user data

Everything in tier 1, plus:

- **Back up right before each deploy**, not only on a schedule: `wp db export` plus the plugin files. Keep the backup with the release notes.
- **Rehearse on staging with a copy of real data** (anonymize personal data first).
- **Versioned database migrations.** Store a schema version in an option. On `plugins_loaded`, if the stored version is older, run each migration step once in order, then save the new version. Migrations must be safe to run twice.
- **Never let a smaller or older copy of data overwrite a newer, larger one.** Sync and import code must compare timestamps or versions, and refuse silent overwrites.
- **Keep starter or demo data away from real accounts.** Demo content must never be written into a signed-in user's data.
- **Preserve fields you don't recognize** when reading and writing records, so newer clients' data isn't stripped by older code.
- **Test writes with disposable accounts**, never real users' data.
- **Have a rollback plan** written down before you deploy: which version to restore, and how.

## Tier 3: When agents write or deploy the code

Everything above, plus:

- **One agent session = one branch = one change = one list of files it may touch.** Parallel agents each get their own Git worktree, so they can't overwrite each other.
- **Stage named files only.** No "add everything" commits when several agents are working.
- **Name the release check before starting** (for example "UI only", "database change", "sign-in change"), and run the checks that type requires.
- **Check for drift before overwriting live content.** If someone edited the live site since your copy was taken, bring their edits in or ask first.
- **Source tests passing is not proof it's live.** Compare what you built, what was deployed, and what the public URL serves.
- **A human approves anything credentialed or irreversible:** real sign-in provider tests, payments, production data changes, deleting content.
- **Agents never handle real passwords or payment details.** Use test accounts, test API keys and the gateway's test mode.

## Handing a site to a team or volunteers

Small clubs, charities and local teams often lose access when one volunteer steps down. Set the site up so no single person is a point of failure:

- **At least two Administrators.** Never leave one person holding the only WordPress Administrator account, domain registrar login or hosting login. Use a shared or role-based recovery email for the domain and host, and enable two-factor authentication ([security.md](security.md)).
- **Editor or Author accounts for everyone else.** Volunteers who update content should not be Administrators. Editors can change all pages and posts; Authors can only publish their own posts. Changing menus or site design needs an Administrator by default. Core roles keep settings, plugins and users out of their way.
- **Regular exports alongside backups.** Schedule off-site backups and periodically save a **Tools → Export** (WXR XML) copy so the organization always holds its own portable content archive. The export doesn't contain image files, so make sure backups include the uploads folder.
- **Write down ownership and offboarding.** Keep a short note listing where the domain, DNS, hosting and email live, who the two Administrators are, and how to remove a departing member's account (reassigning their posts to another user on deletion).
- **Keep the dashboard simple.** Install only the plugins the team uses and show editors the Pages and Posts screens rather than site settings.

Go deeper: https://developer.wordpress.org/plugins/plugin-basics/ · https://developer.wordpress.org/advanced-administration/
