---
title: Local services profile
description: "What a local service business needs (trades, salons, cleaners, studios): services and prices, areas served, reviews, quote requests and local search, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, local-services, local-business, trades, salon, quote-form, local-seo, reviews]
verified_against: "7.2"
updated: 2026-12-04
---

# Local services

For businesses that serve people nearby: plumbers, electricians, cleaners, landscapers, salons, dog groomers, studios. Visitors want to know **do you do what I need, do you cover my area, can I trust you, and how do I get a price or a time.** The goal is calls, quote requests and bookings.

## Ask the person first

1. What services do you offer, and can you show starting prices?
2. Which towns or neighborhoods do you cover?
3. How do customers usually reach you: phone, text, a quote form, or booking a time?
4. Do you have reviews (Google, Facebook, other sites) and before-and-after photos?
5. Licenses, insurance, guarantees or memberships to show?
6. Do you need online booking? If yes, also read [appointments.md](appointments.md).

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | What you do, area, phone button, quote button, a review | Yes |
| Services | One child page per main service, with a starting price | Yes |
| Areas we serve | Named towns and neighborhoods | Yes |
| Reviews | Real reviews and a link to the Google Business Profile | Yes |
| Get a quote | Short form: name, contact, service, area, details, photo upload | Yes |
| About | Owner, team photo, years in business, licenses, insurance | Yes |
| Gallery | Before-and-after photos | Often |
| FAQ | Prices, call-out fees, guarantees | Often |

## Features

- **Must have:** tap-to-call phone link in the header, a short quote form that sends to an inbox the owner reads, opening hours, service area, mobile-first layout, LocalBusiness schema.
- **Often wanted:** online booking, photo uploads on the quote form, emergency call-out banner, financing information, a maintenance plan sign-up.

## Content model

Pages are enough. Make each service a child page of Services so it gets its own URL and can rank for "[service] in [town]". For many projects, a "project" post type with a service taxonomy works like the [portfolio.md](portfolio.md) model ([core/data-model.md](../core/data-model.md)).

## Design

Block theme, phone number and quote button in the header on every page. A trust row near the top: years in business, licensed and insured, star rating. Real photos of the team and work beat stock photos.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Forms (quote requests) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Form emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Search listing (if core isn't enough) | Titles and descriptions, LocalBusiness schema and opening hours | Duplicate markup with the theme, which features are paid | "seo", "schema" |
| Booking a time | See [appointments.md](appointments.md) | | "appointment booking" |

## Common mistakes

- Quote forms emailing an address nobody checks, or landing in spam. Test it and set up SMTP.
- No prices at all. A "from" price filters out bad leads and builds trust.
- One "Services" page listing everything. Separate pages per service and area perform better in local search.
- Name, address and phone different from the Google Business Profile.
- Fake or unattributed reviews. Use real ones, with permission.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Phone link works on a phone; quote form tested end to end
- [ ] Name, address, phone and hours match the Google Business Profile
- [ ] Every service has its own page with a starting price
- [ ] LocalBusiness schema checked with a structured data testing tool
- [ ] Licenses and insurance shown accurately

## Starter Blueprint

[blueprints/local-services.json](blueprints/local-services.json): no plugins. Creates Home (front page) with phone and quote buttons, a Services page with Repairs, Installations and Maintenance plans child pages and starting prices, and Areas we serve, Reviews, About and Get a quote pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
