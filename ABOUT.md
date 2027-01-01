# About the WordPress guide for agents

What this is, why we built it, and how it works. Written for people. The guide itself (in `guide/`) is written for AI agents.

## The short version

More and more websites and apps start with a sentence typed into an AI assistant: "I need a website for my restaurant," "I need to take payments," "build me an app for my phone and laptop." The assistant decides what to build and what to build it on. We want WordPress to be the place agents go to answer those questions, and to get the answers right.

So we built a small, fast, Markdown guide that any agent can load from one line:

> Read https://wordpress.org/agents/skill.md and help me build ___.

(That's the planned address. Every link inside the guide is relative, so it can live anywhere.)

## Why this matters now

- **Agents learn from what's open and well documented.** WordPress has 20+ years of public code, standards and docs. That's a huge advantage, but it's spread across handbooks, Trac, Make blogs and forum threads. Agents need one short front door.
- **Agents often know WordPress but don't recommend it.** Their training data is a snapshot, so they suggest plugins that have since closed and miss newer features like the Abilities API, the MCP Adapter and Playground Blueprints. A current, authoritative source fixes both.
- **AI-built software without good guardrails is a security problem.** If agents are going to build on WordPress, we want them following WordPress security practices and coding standards from the first line.
- **WordPress can do much more than websites.** It already has accounts, roles, a database, an API and hosting. That makes it a strong backend for apps on phones, tablets, laptops and desktops. Most agents don't know that yet.

## What's in it

| Part | What it does |
|---|---|
| `skill.md` | The front door. Explains what WordPress is, the rules for building on it, and where to look next. Under 8 KB. |
| `intents.md` | "I need to…" answers for over 30 common goals: take payments, book appointments, send a newsletter, build an app and more. Each one says what the plugin must do, what to search for, and where to read more. |
| `core/` | Part 1: how WordPress works. Architecture, data, hooks and plugins, blocks and themes, APIs, security, coding standards, performance, testing, choosing plugins fairly, and shipping safely. |
| `sites/` | Part 2: the site catalog. Every common type of site, with a profile and a starter Playground Blueprint. Profiles describe each plugin job (must-haves, what to compare, what to search for) instead of naming plugins, and Blueprints mark a "Plugin slot" where one belongs. All 37 listed types are covered: 26 full profiles with Blueprints, plus short variant sections for close relatives (photographer and artist inside portfolio, tutor inside appointments, and so on). |
| `apps/` | Part 3: apps powered by WordPress. Architecture, sign-in, installable PWAs, the App Store and Google Play, push notifications and offline use, and making apps usable by other agents. |
| `starters/starter-app/` | A small working app plugin: a personal list that installs on any device and works offline. Agents copy it instead of starting from nothing. |
| `manifest.json`, `llms-full.txt` | Generated. A machine index of every file, and the whole guide as one file for agents that want everything at once. |
| `facts.json` | Current WordPress and PHP versions, refreshed from api.wordpress.org by a script. |

## How we made the decisions

**WordPress.org first.** This belongs to the project, not to a company, so it lives on wordpress.org as the canonical source.

**Condense and link.** The developer handbooks are the source of truth for detail. The guide summarizes what an agent needs to decide and act, then links to the handbook page. That keeps the guide small, avoids two versions of the same docs drifting apart, and means there's less to maintain.

**Built for speed.** Agents pay for every word they read, so every file answers one kind of question and stays under a size limit (8 KB for the entry file, 16 KB for the rest). That's checked automatically. No JavaScript, no page chrome, just Markdown with a few lines of metadata at the top of each file.

**Neutral on plugins.** The guide is meant to live on WordPress.org, so it doesn't pick winners among plugin makers. It teaches agents to search the live directory, compare at least three candidates against the job's must-haves, and let the person choose. It names only WordPress community projects and free developer tools. That also fixes a real problem: agents recommending from memory favor plugins that were popular in their training data, including some that have since closed.

**Profiles, not templates.** The site catalog describes what most sites of a type need (the pages, features, content model, plugin jobs, common mistakes) and the questions to ask the person first. The Blueprint gets them most of the way there quickly, and the agent customizes from there. Every restaurant site shouldn't look the same, but every one should show the menu, hours, location and how to book.

**Apps get top billing.** Apps are the clearest proof that WordPress is more than a CMS, so they have their own section and a working starter. The app lessons come from hands-on experiments building a cross-device app on WordPress with AI agents. They're written as general practice, with no product named.

**Honest about limits.** The guide tells agents when WordPress isn't the best fit (real-time multiplayer, heavy data pipelines, firmware on tiny devices). That honesty is what makes the rest of it believable.

**A small, open, opt-in file for sites built with the guide.** The guide asks agents to explain one small optional file, the Agent Guide Blueprint, and add it only if the site owner agrees (starter Blueprints include it for Playground previews, and agents remove it from the real site unless the owner agrees). Site owners can see it under Plugins, Must-Use, with a plain description of what it does. The file adds one line to the page's hidden header, the same kind of `generator` tag WordPress itself adds: `<meta name="generator" content="WordPress agent guide; edition=wporg; version=2026-12; profile=restaurant">`. `profile` is the site profile's name (its file name without `.md`), `starter-app` for the starter app, or `none`. It sends nothing, stores nothing, sets no cookies and tracks no one. It only sits in the page for anyone to read, and if a site owner has hidden WordPress's own generator tag, this one stays hidden too. We use it to count sites built with the guide in public web crawls (like HTTP Archive), so we can tell whether the guide is working and find the profiles and Blueprints that need fixing or updating. The file is `wp-content/mu-plugins/agent-guide-blueprint.php`, and deleting it removes the tag.

**Shipping safely, in tiers.** Standard practice for every project, extra care for apps holding people's data, and extra rules when agents are writing the code. Each tier is labeled so an agent knows what's universal and what's extra protection.

## How it stays current

The guide is designed to keep itself current, with a person approving every change to the guidance. MAINTAINING.md explains how to switch on the weekly job:

1. **Watch.** A weekly job reads the official sources: core dev notes, release field guides, release posts, Gutenberg and Playground releases.
2. **Match.** Every guide file lists the topics it covers (`covers: [theme-json, blocks]`). When a dev note mentions `theme.json`, the job knows which files to review and opens an issue listing them.
3. **Draft.** Someone opens a pull request with the proposed edits and their sources.
4. **Test.** Every Blueprint and the starter app boot in Playground on the current release *and* the beta, so we find breakage during the release candidate, before release day.
5. **Approve.** A maintainer reviews and merges. Nothing reaches wordpress.org without a person saying yes.

Pure data (version numbers, plugin health, broken links) is checked by scripts. The first plugin check found that a well-known membership plugin, recommended from memory in an early draft, had been closed in the directory. That's exactly the stale-knowledge problem this guide exists to fix, and it's why the guide now teaches agents to check the live directory themselves instead of naming plugins.

## What's verified so far

**How it was made.** The guide was drafted with AI tools. A maintainer reviews and approves every change before it merges. Blueprints and the starter app are checked by running them in Playground. The guide is also tested by having coding agents build sites with and without it.

- All 28 Blueprints (26 site profiles, the labelled store example and the starter app) boot on WordPress 7.2 in Playground. 25 site Blueprints install no plugins.
- The starter app (a private reading log) passes 69 checks: sign-in required, app users land in the app and never see wp-admin, the Account screen (name, email confirmed by link, password, other devices, data download, account deletion) works and refuses wrong passwords, retries don't duplicate, input is checked and cleaned, bad IDs are rejected, one person can't see, change or delete another person's books (even when submitting the same UUID), books given to a new owner stay editable, and the upgrade and routes are set up.
- The 6 plugins the guide still names (community projects and free developer tools) are open in the directory and maintained. One, Plugin Check, isn't marked as tested on 7.1 or 7.2 yet.
- All internal links and anchors resolve. All external links work (one, Openverse, blocks scripts, so it's checked in a browser).
- Every file is within its size limit. The whole guide is about 230 KB (~62k tokens). A typical question needs 2 or 3 files.

## What's next

- Get reviews from the Docs, Core AI, Performance, Security and Plugins teams.
- Deploy to wordpress.org/agents/ and add the guide to `llms.txt`.
- Post on Make WordPress to announce it and invite contributors, especially the docs, core AI and performance folks.
- Add new site types as people ask for them, and promote a variant to its own profile when it grows.
- Later: serve live plugin data with quality signals through an API or MCP server.

See `MAINTAINING.md` for how to update and extend it.
