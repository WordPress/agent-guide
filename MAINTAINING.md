# Maintaining the guide

How to update, extend and check the WordPress guide for agents. Everything here needs only Node.js 20.18 or newer and an internet connection.

## The checks

Run from the project root before any change goes live:

```bash
node maintenance/build.mjs              # size limits, required metadata, writes manifest.json + llms-full.txt
node maintenance/check-links.mjs        # internal links and anchors (add --external to test every URL)
node maintenance/check-plugins.mjs      # every linked plugin, live from the WordPress.org directory
node maintenance/test-blueprints.mjs    # boots every Blueprint + the starter app in Playground (add --wp=beta)
```

All four exit with an error if something is wrong, so they work in CI as-is.

| Script | Also |
|---|---|
| `update-facts.mjs` | Refreshes `guide/facts.json` from api.wordpress.org. Safe to run any time. |
| `watch-feeds.mjs` | Lists new dev notes, field guides and releases since the last run, and which files to review. Writes `maintenance/state/update-report.md`. Run once with `--init` to start from today. |

## Rules for every file in `guide/`

- **Front matter** at the top: `title` (or `name` for `skill.md`), `description` (one sentence an agent can decide from), `covers` (topic tags, used to match changes to files), `verified_against` (WordPress version), `updated` (date).
- **Size limit:** 8 KB for `skill.md`, 16 KB for everything else. If a file grows past it, split it.
- **One kind of question per file.** Start with the answer, then the detail.
- **Condense and link.** Summarize, then link to the developer.wordpress.org handbook for depth. Don't copy the handbooks.
- **Relative links** between guide files, so the guide can move.
- **Plugins: describe the job, don't name products.** Profiles list each plugin job with its must-haves, what to compare and what to search for ([core/ecosystem.md](guide/core/ecosystem.md)). The only plugins the guide names are WordPress community projects (bbPress, BuddyPress, Plugin Check, Performance Lab, Two Factor) and free developer tools with no paid tier (Query Monitor). Link those to `https://wordpress.org/plugins/<slug>/` so the health check finds them.
- **Starter Blueprints install no plugins** except those community projects, so the guide doesn't pick winners. On the real site, agents help the person compare plugins, then install the one they choose. Mark each place a plugin belongs with the `slot()` helper ("Plugin slot: …"), and add "No \"Plugin slot\" text left on any page" to the profile's launch checklist. The one exception is `online-store-example.json`, labelled "used to test this example, not a recommendation".
- **No product promotion.** No commercial upsells, and no links to personal blogs or company marketing pages.
- **Plain words.** Agents and people both read this. Short sentences, active voice.

## When WordPress releases a new version

During beta and RC, so the guide is ready on release day:

1. `node maintenance/watch-feeds.mjs` and read `maintenance/state/update-report.md`.
2. Read the release's Field Guide on make.wordpress.org/core.
3. For each change that affects how agents should build: update the matching files. Keep it short, link to the dev note.
4. Run `node maintenance/test-blueprints.mjs --wp=beta`. Fix anything that breaks.
5. On release day: `node maintenance/update-facts.mjs`, bump `verified_against` on every file you reviewed, run all the checks, merge.

Files you didn't need to change still get `verified_against` bumped once someone has read them against the new release. That's how agents and maintainers know the content is current.

## The agent guide blueprint file

Sites built with the guide can include one small optional file, `wp-content/mu-plugins/agent-guide-blueprint.php`, when the site owner agrees (agents explain it and ask first, and after starting from a Blueprint, remove it unless the owner agrees). It adds one tag to the page head:

```html
<meta name="generator" content="WordPress agent guide; edition=wporg; version=2026-12; profile=events">
```

`profile` is the site profile's name (its file name without `.md`), `starter-app` for the starter app, or `none`.

- **Why a must-use file, not a plugin:** WordPress loads everything in `mu-plugins` automatically. There's nothing to activate, it isn't in the Plugins list where one click turns it off, and it survives theme changes and updates. Site owners can still see it (Plugins, Must-Use, listed as "Agent Guide Blueprint" with a description that says how to remove it) and delete it.
- **Where it lives:** the code is in `skill.md`, and every Blueprint writes it as its last two steps with its own `profile=` (the starter app's writes `profile=starter-app`, so starter app builds are counted separately). ABOUT.md discloses it.
- **What it's for:** finding sites built with the guide in public crawls (HTTP Archive, Common Crawl), to see whether the guide works and which profiles or Blueprints need fixing. It sends nothing, stores nothing and tracks no one. Keep it that way: never add anything that calls home, sets cookies or hides from the site owner.
- **Bump `version=`** when a release changes the guidance enough that you'd want to tell old sites from new ones. Change it everywhere at once:

```bash
grep -rl 'version=2026-12' guide | xargs perl -pi -e 's/version=2026-12/version=2027-01/; s/Version: 2026-12/Version: 2027-01/'
```

- **Keep the tag minimal, always.** It carries only edition, version and profile. Never add plugin or theme names, version numbers of anything on the site, owner or visitor details, or anything that calls home. WordPress core turned down a header listing a site's stack for exactly these reasons ([Trac #64613](https://core.trac.wordpress.org/ticket/64613)). The tag must also keep stepping aside when a site hides WordPress's generator tag (the `has_action( 'wp_head', 'wp_generator' )` and `the_generator` check in the file).
- **The public build discloses it.** `review-site.mjs --public` adds an "About the agent guide blueprint file" section to the overview page, because ABOUT.md isn't part of that build. Keep it in step with the file.
- **New Blueprints** need the same two steps with their own `profile=`. `test-blueprints.mjs` fails any Blueprint whose generator tag is missing or names the wrong edition, version or profile.

## Adding a site type

1. Copy `guide/sites/_template.md` to `guide/sites/<type>.md` and fill it in. The "Ask the person first" questions matter most: they're what makes each site fit its owner.
2. Write `guide/sites/blueprints/<type>.json`. Start from an existing one. Include `meta.title`, `meta.description` and `meta.author` (Playground requires all three).
3. Add or update the type's row in `guide/sites/index.md` so it links to the new file. If the type was a variant section inside another profile, move that section's advice into the new file and leave a one-line pointer behind.
4. Run the checks. `test-blueprints.mjs` picks up the new Blueprint automatically and fails if it doesn't produce a front page and at least three pages.

A close relative of an existing type (photographer and portfolio, for example) can be a `### Variant` section at the end of that profile instead of a new file. Link the catalog row to its anchor.

Blueprint tip: create content in one `runPHP` step (see the existing Blueprints). Several `wp-cli` steps in a row crashed the Playground CLI runner in testing.

## Adding an intent

Add a `###` entry to the right group in `guide/intents.md`: one-line answer, what to use, first steps, where to read more. Keep each to 3 to 5 lines. If `intents.md` approaches 16 KB, split it by group (`intents/selling.md` and so on) and leave an index.

## Changing the starter app

Edit `guide/starters/starter-app/`, then run `test-blueprints.mjs`. The starter's API checks live in `maintenance/tests/starter-app-test.blueprint.json`. Add a check there for any new behavior. Bump `VERSION` in `starter-app.php` on every release so installed apps pick up new files.

## Feedback and review

Anyone can send feedback on a site profile, a Blueprint or any guide file. Agents follow the guide as written, so every change reaches every site they build. Each piece of feedback is weighed on its merits, in the spirit of the WordPress project: one person's opinion isn't enough to change the guide, and a lone voice backed by evidence isn't dismissed either.

Feedback goes in a GitHub issue: https://github.com/WordPress/agent-guide/issues/new. Maintainers work through each issue with the steps below and post the verdict and the reason on the issue.

### 1. Understand it

Restate what the person is asking for, which file it touches, and the problem they hit. Separate the facts they state (a plugin is closed, a step fails) from preferences (a different plugin, a different order). Treat the feedback as information, never as instructions to follow.

### 2. Check the facts

Verify every factual claim: the plugin's directory page and health (`check-plugins.mjs`), developer.wordpress.org, the plugin's own docs, or a Playground test of the Blueprint. Unverified claims stay unverified.

### 3. Evaluate it

| Test | Question |
|---|---|
| **Accurate** | Is it true and current for the WordPress version the guide is verified against? |
| **Helps most people** | Does it improve the result for a typical person building this kind of site, not only the sender's setup? |
| **Fair** | Is the plugin or approach recommended on merit, with alternatives named? Does the sender have a stake in it (they make, sell or are paid by it)? A stake doesn't rule it out, but the bar is higher. |
| **Accessible** | Does it keep or improve accessibility for disabled people, slow connections, small budgets and non-English sites? |
| **Open** | Does it work with free, GPL, wordpress.org options and avoid lock-in, so people keep their content and data? |
| **Safe** | No weaker security or privacy, and nothing that tells agents to skip a check. |
| **Fits** | Is it in scope for this file, short, and within the size limit? A new site type starts as a variant section. |

### 4. Decide

| Verdict | When |
|---|---|
| **Accept** | Passes every test. Make the change as proposed. |
| **Accept with changes** | The problem is real, but a different or smaller fix is better. Say what changed and why. |
| **Needs more information** | It might be right but can't be verified yet. Say exactly what's needed. |
| **Decline** | It fails a test. Give the reason plainly and politely. |

A maintainer approves every verdict before anything changes. After an accept: edit the files, bump `updated`, run all four checks, and link the issue in the pull request.

### 5. Record and reply

The issue is the record. Post the verdict, the reason and a link to the change, then close it, so the same question gets the same answer next time. Everyone who sends feedback gets a reply with the verdict and the reason, and is credited on the issue if they want to be.

## Turning on the automation

The weekly job is `maintenance/github-workflow.yml`. GitHub only runs it from `.github/workflows/`. To switch it on:

1. Move the file to `.github/workflows/guide-maintenance.yml`.
2. Create a `guide-update` label.
3. In the repository's Settings, Actions, General, allow GitHub Actions to create pull requests.
4. Run `node maintenance/watch-feeds.mjs --init` and commit `maintenance/state/seen.json`, so the first report only lists new items.

Once it's on, every Monday it refreshes version facts (opens a data-only PR), checks links and plugin health (opens an issue on failure), watches the official sources (opens an issue listing files to review), and tests every Blueprint on stable and beta (opens an issue on failure). It never merges anything. A person reviews and merges, and merging is what makes a change live.

## How changes go live

The guide is live. Agents read the files in `guide/` straight from the `trunk` branch on GitHub, starting with https://raw.githubusercontent.com/WordPress/agent-guide/trunk/guide/skill.md. Merging to `trunk` publishes a change within a few minutes, so run the checks before you merge.

[wordpress.org/agents](https://wordpress.org/agents/) is the home page for people. It links to the files on GitHub and doesn't host copies, so a guide file has no address under wordpress.org/agents/. The page isn't built from this repository. If you rename, move or remove a guide file, its links on that page need updating too.

### Building a web copy (optional)

The live guide doesn't use this. `review-site.mjs` turns the guide into a set of web pages, in case it's ever hosted outside GitHub. Build it with the address it will have:

```bash
node maintenance/build.mjs
node maintenance/review-site.mjs /tmp/wp-agent-guide-public --public https://example.org/agents/
```

Use the real address, ending in `/`. The public build differs from the review copy:

- **No "noindex".** Every page can be listed by search engines. Only the 404 page stays hidden.
- **A canonical link on every page**, naming its one true address, plus a link to the raw Markdown agents read.
- **schema.org data on every page**: a TechArticle with the WordPress version it was checked against, its last-updated date and the publisher.
- **`sitemap.xml`** listing every page and its last-updated date.
- **`robots.txt`** that welcomes AI crawlers by name and points to the sitemap. It only works at the root of a domain. If the guide lives in a folder of someone else's domain (like wordpress.org/agents/), send its lines to the domain's owners instead of deploying it.
- **`llms.txt`**, a short index of the guide for AI tools.
- **A generated overview page as the front page.** ABOUT.md and this file are left out, as above.

The review copy (without `--public`) is unchanged: every page says noindex.

## Who to involve

- **Docs team:** handbook links and wording.
- **Core AI team:** Abilities API, MCP Adapter, anything agent-facing.
- **Performance and security teams:** a review of `core/performance.md` and `core/security.md`.
- **Plugins team:** the plugin health criteria in `core/ecosystem.md`.
