---
title: Reference or knowledge base profile
description: "What a reference, documentation or knowledge base site needs: nested guides, search, tables of contents, FAQ, glossary, versioning and feedback, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, documentation, knowledge-base, reference, help-center, faq, glossary, search, wiki]
verified_against: "7.2"
updated: 2026-12-04
---

# Reference or knowledge base

Answers questions: product documentation, a help center, a reference or information site, an internal handbook. Readers arrive from search with one question and want **the answer on the first page they land on, then the next step.** Good structure and search matter more than design.

## Ask the person first

1. Who reads it: customers, developers, staff, the public?
2. How many pages to start, and who writes and reviews them?
3. Do you document several product versions at once?
4. Public, private to logged-in users, or a mix?
5. Is there existing content to import (a wiki, Google Docs, Markdown files)?
6. Do readers need to contact support from a page?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Search box first, then the main sections | Yes |
| Getting started | The shortest path to a first success | Yes |
| Guides | Task-based pages, one task each | Yes |
| Reference | Settings, fields, API, limits | If technical |
| FAQ | Short answers that link to full guides | Often |
| Glossary | Plain-language definitions | Often |
| Feedback | Report an error or request a page | Yes |
| Changelog | What changed, by date or version | If a product |

## Features

- **Must have:** fast, accurate search, a page hierarchy with breadcrumbs, a table of contents on long pages, "last updated" dates, headings that read as questions or tasks, linkable sections, a feedback route.
- **Often wanted:** "was this helpful?" ratings, versioned docs, private sections, related articles, copy buttons on code, translations.

## Content model

Nested pages are enough for most docs: parents for sections, children for articles, with menu order for sequence. A knowledge base plugin adds a "doc" post type, categories and its own search. Write each page to answer one question. Readers (and AI assistants) land on single pages from search ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with a narrow reading column, a sidebar or breadcrumb for the section, and search in the header. Screenshots with alt text. Code in Code blocks, not images.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Knowledge base structure (or core nested pages) | Doc categories, ordering, breadcrumbs, its own search | | "knowledge base", "documentation" |
| Better search | Searches what people look for (custom fields included), ranks by relevance, works with the theme's search | Index size, which features are paid | "search relevance" |
| Tables of contents | Built from headings, links work with keyboard and screen readers | | "table of contents" |
| Private sections | Restrict pages by role or level, login, works with page caching | Membership levels, which features are paid | "restrict content", "members only" |
| Search listing (if core isn't enough) | Titles and descriptions, FAQ and article schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Pages organized by the team's structure instead of the reader's tasks.
- Default search that ranks by date. Use better search for large docs.
- One giant page per topic. Split by task so search lands on the answer.
- Screenshots of text, which can't be searched, translated or read aloud.
- No owner or review date, so pages quietly go stale.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Search tested with the top 10 real questions
- [ ] Every page has a clear title, a last-updated date and an owner
- [ ] Breadcrumbs and next-step links work
- [ ] Feedback route tested
- [ ] Private sections checked while logged out

## Starter Blueprint

[blueprints/reference.json](blueprints/reference.json): no plugins. Creates a search-first Home (front page), a Getting started section with three ordered child pages, a Guides section with one guide, and FAQ, Glossary and Feedback pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
