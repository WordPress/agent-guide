# WordPress guide for AI agents

Short Markdown files that teach AI agents to plan, build and ship websites and apps on WordPress. The guide's home page is [wordpress.org/agents](https://wordpress.org/agents/).

Agents start with [guide/skill.md](guide/skill.md), which points them to the few files each question needs.

## What's here

| Path | What it is |
|---|---|
| [guide/](guide/) | The guide: core knowledge, apps, a starter app, and 26 site profiles with Playground Blueprints |
| [maintenance/](maintenance/) | Scripts that build and check the guide |
| [ABOUT.md](ABOUT.md) | What the guide is, why it exists and how decisions were made |
| [MAINTAINING.md](MAINTAINING.md) | How to update it, the rules for each file and how feedback is reviewed |

## Check your changes

You only need this if you're changing the guide. Install [Node.js](https://nodejs.org/) 20.18 or newer, and make sure you're online. The scripts need no other setup. The last one downloads WordPress Playground by itself.

```bash
node maintenance/build.mjs
node maintenance/check-links.mjs
node maintenance/check-plugins.mjs
node maintenance/test-blueprints.mjs
```

`build.mjs` creates `guide/manifest.json` and `guide/llms-full.txt`, so don't edit those two by hand.

## Contribute

Found something wrong, missing or out of date? [Open an issue on GitHub](https://github.com/WordPress/agent-guide/issues/new). You'll need a GitHub account.

Before changing a guide file, read the rules in [MAINTAINING.md](MAINTAINING.md).

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).
