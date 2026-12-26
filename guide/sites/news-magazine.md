---
title: News site or magazine profile
description: "What a news site or magazine needs: sections, bylines and multiple authors, an editorial workflow, a section-based home page, subscriptions, corrections and standards pages, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, news, magazine, publication, journalism, editorial-workflow, co-authors, subscriptions, corrections]
verified_against: "7.2"
updated: 2026-12-04
---

# News site or magazine

A publication with a team: local news, trade news, a culture magazine, a student paper. It builds on the [blog.md](blog.md) profile and adds sections, several authors, an editorial workflow and the trust pages readers and search engines expect. Readers want **what's new, what matters to them, and whether they can trust the source.**

## Ask the person first

1. What do you cover, and for whom (a town, an industry, a topic)?
2. How many writers and editors? Who approves stories before they go live?
3. How often do you publish, and do you need breaking news on the home page?
4. How is it funded: ads, subscriptions, memberships, donations, sponsors?
5. Do you need a print edition, a newsletter or a podcast alongside the site?
6. Are there legal review needs (court reporting, corrections, right of reply)?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Top stories, then a block per section | Yes |
| Section archives | One category per section (News, Business, Culture, Opinion) | Yes |
| Article (each) | Headline, byline, date and updated date, body, related stories | Yes |
| Author pages | Bio, photo, all their articles | Yes |
| About us | Ownership, funding, team, editorial standards | Yes |
| Corrections policy | How mistakes are fixed and shown | Yes |
| Send a tip | How to contact the newsroom safely | Often |
| Subscribe | Free briefing, paid support | Often |
| Advertise | Audience, formats, rates | If ad-funded |

## Features

- **Must have:** sections as categories, clear bylines and dates (published and updated), author pages, fast article pages on phones, a corrections process, search, RSS, social and search previews, a newsletter sign-up.
- **Often wanted:** co-authored bylines, editorial statuses and scheduling, breaking-news banner, live updates, paid subscriptions or memberships, ad slots, a news sitemap, republishing rules.

## Content model

Core posts with categories for sections and tags for topics, people and places. Opinion and sponsored content get their own category and a visible label. Multiple bylines need a co-authors plugin. Editors are users with the Editor role, writers are Authors or Contributors ([core/data-model.md](../core/data-model.md)). Never delete a corrected article: update it and add a correction note.

## Design

Block theme with a home template built from Query Loop blocks, one per section. Keep article pages clean: headline, byline, date, image, text. Ads must never push the first paragraph below the fold on phones.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Multiple bylines and guest authors | Several authors per story, guest authors without logins, author archives and feeds | | "co-authors", "multiple authors" |
| Editorial workflow | Custom statuses, an editorial calendar, notes between editors | | "editorial calendar", "editorial workflow" |
| Newsletter and paid subscriptions | Double opt-in, unsubscribe, paid tiers if needed, export | Fees, sending cost ([newsletter.md](newsletter.md)) | "newsletter", "paid subscriptions" |
| Search listing (if core isn't enough) | Titles and descriptions, a news sitemap and article schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |

## Common mistakes

- No updated date or correction notes, which erodes trust.
- Opinion, sponsored and news content that look identical.
- Home page built by hand every day instead of from Query Loops.
- Heavy ad scripts that make articles slow and jumpy on phones.
- Everyone as Administrator. Give writers the Author or Contributor role.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Sections set up as categories; default category renamed
- [ ] Roles assigned (Editor, Author, Contributor), no shared logins
- [ ] About, corrections policy and contact pages live
- [ ] Article schema and author pages checked
- [ ] Article pages tested on a phone with ads turned on

## Starter Blueprint

[blueprints/news-magazine.json](blueprints/news-magazine.json): no plugins. Creates News, Business, Culture and Opinion sections, a sample Author account and four stories, a Home page (front page) with a Query Loop per section, a Latest posts page, and About us, Send a tip, Corrections policy, Advertise and Subscribe pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
