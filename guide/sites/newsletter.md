---
title: Newsletter profile
description: "What a newsletter site needs: a sign-up first home page, an issue archive, welcome emails, deliverability, sponsors and paid tiers, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, newsletter, email, subscribers, deliverability, paid-subscriptions, sponsors]
verified_against: "7.2"
updated: 2026-12-04
---

# Newsletter

An email publication with a website behind it. The site's job is to **turn visitors into subscribers**, and to keep every issue online as a page that can be found, shared and linked. WordPress lets the writer own both the list and the archive, instead of renting them from a platform.

## Ask the person first

1. What is it about, who is it for, and how often will it go out?
2. Do you already have subscribers to import? Where from? (Bring proof of consent.)
3. Free, paid, or free with a paid tier?
4. Do you want sponsors or ads in issues?
5. Should each issue also be published on the site?
6. How many subscribers do you expect? Large lists need a sending service, not the web host's mail.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | One-line promise, sign-up form, recent issues | Yes |
| Archive | Every issue, newest first (the posts page) | Yes |
| Issue (each) | The issue as a web page | Yes |
| About | Who writes it and what readers get | Yes |
| Sponsor | Audience, rates, slots | If sponsored |
| Contact | How to reach the writer | Yes |

## Features

- **Must have:** a sign-up form on every page, double opt-in, a welcome email, one-click unsubscribe, an authenticated sending domain (SPF, DKIM, DMARC), a privacy policy, the sender's postal address in every email where the law requires it.
- **Often wanted:** paid tiers, a referral program, segments by interest, automated welcome sequences, sponsor slots, issue analytics.

## Content model

Each issue is a post, so it gets a permanent link and an archive for free. The email plugin stores subscribers and lists in its own tables. Use one category per newsletter if there are several ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with the sign-up form above the fold on the home page and at the end of every issue. Keep issue pages readable like a letter: one column, generous type.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Lists, forms and sending | Double opt-in, one-click unsubscribe, consent record, welcome email, import and export of subscribers | Runs on the site or an outside service, subscriber limits, sending cost, automations, paid tiers | "email newsletter", "newsletter subscribers double opt-in" |
| Site email that arrives | Works with the person's mail service, test send, log | Where messages and logs are stored | "smtp email delivery" |
| Sign-up spam | Works with the chosen form, accessible to everyone | Sends visitor data elsewhere? | "form spam protection" |

First decide where sending happens: a plugin that uses a sending service, a plugin for an outside newsletter service, or a host's built-in newsletter. Ask what the person already uses and can afford.

## Before sending

- Show the writer the draft and how many confirmed subscribers will get it, then ask before sending. An email can't be recalled.
- A new site has no confirmed subscribers. Say so before publishing the first issue.
- Send a test to an inbox the writer controls.
- Import only people who agreed to get email, and ask the writer to confirm that.

## Common mistakes

- Sending large lists through the web host's mail. Use a sending service with an authenticated domain.
- Importing a list without consent, which breaks the law in many countries and wrecks deliverability.
- No welcome email, so new subscribers forget why they signed up.
- Issues that only exist in email, invisible to search and impossible to link to.
- Hiding the unsubscribe link.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] SPF, DKIM and DMARC set up for the sending domain
- [ ] Sign up, confirm, welcome email, unsubscribe all tested
- [ ] A test issue sent to Gmail, Outlook and Apple Mail
- [ ] Privacy policy and postal address in place
- [ ] Paid sign-up and cancellation tested in test mode, if paid

## Starter Blueprint

[blueprints/newsletter.json](blueprints/newsletter.json): no plugins. Creates a sign-up-first Home (front page) with recent issues, an Archive posts page with two sample issues, and About, Sponsor and Contact pages. In the Blueprint, each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch. Playground doesn't deliver real email, so use it to shape the site, then test sending on a real one.
