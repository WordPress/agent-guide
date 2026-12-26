---
title: Software product site profile
description: "What a software product or SaaS marketing site needs: a clear promise, features, pricing, customers, changelog, docs, security and legal pages, and trial sign-up, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, software, saas, product-marketing, landing-page, pricing, changelog, startup]
verified_against: "7.2"
updated: 2026-12-04
---

# Software product site

The marketing site for an app, SaaS product, plugin or developer tool. Visitors want to know **what it does for them, what it costs, whether people like them use it, and how to try it.** The site's job is sign-ups and sales conversations. The product itself usually lives elsewhere (an app, or a WordPress app built from [../apps/overview.md](../apps/overview.md)).

## Ask the person first

1. Who is it for, and what's the single biggest problem it solves?
2. How do people start: free trial, free plan, demo request, download?
3. What are the plans and prices, and can they be public?
4. Who are your best customers, and can you name them?
5. Where do docs, status and support live?
6. Do you sell downloads or licenses directly (plugins, desktop apps)?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Promise, proof, call to action, one screenshot | Yes |
| Features | Each feature as a problem solved | Yes |
| Pricing | Plans, what's included, FAQs | Yes |
| Customers | Case studies with numbers | Often |
| Changelog | What shipped, by date | Yes |
| Blog | Product news and useful articles | Often |
| Docs | Link to the docs site ([reference.md](reference.md)) | Yes |
| Contact sales | Short demo or sales form | If sales-led |
| Security | Data handling, compliance, vulnerability reporting | Yes |
| Terms and Privacy policy | Legal | Yes |

## Features

- **Must have:** one clear call to action repeated on every page, honest pricing, real screenshots, fast pages, the legal and security pages buyers check, analytics that respect privacy and consent.
- **Often wanted:** comparison pages, integration directory, customer logos, interactive demo, a status page link, localization, license sales and updates for downloadable software.

## Content model

Pages for the marketing site, posts for the blog. For many integrations or customer stories, add a post type with a Query Loop ([core/data-model.md](../core/data-model.md)). Keep the changelog as a page or a post category with dates, not a list nobody updates.

## Design

Block theme built from patterns: hero, logo row, feature grid, testimonial, pricing table, FAQ, call to action. Keep the navigation short and the sign-up button in the header.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Forms (demo, sales and contact) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Selling downloads and licenses | Downloads, license keys, renewals, refunds, export ([online-store.md](online-store.md)) | Fees, outside account needed | "software licensing", "digital downloads" |
| Analytics | Page views and sources, privacy-friendly settings, consent where the law requires it | Data kept on the site or sent to a service | "analytics", "statistics" |
| Search listing (if core isn't enough) | Titles and descriptions, SoftwareApplication schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |
| Redirects for old URLs | Permanent (301) redirects, a log of 404s, import and export | | "redirect" |

## Common mistakes

- A home page that describes the technology instead of the customer's outcome.
- Hiding the price behind "contact us" when the product is self-serve.
- Stock illustrations instead of real product screenshots.
- No security or privacy page, which stalls business buyers.
- Breaking old URLs at each redesign. Add redirects.

## Launch checklist

- [ ] Sign-up or trial flow tested end to end from the site
- [ ] Pricing matches the billing system
- [ ] Security, Terms and Privacy pages published
- [ ] Analytics respect consent; forms deliver to the right inbox
- [ ] Social and search previews checked for Home and Pricing

## Starter Blueprint

[blueprints/software-product.json](blueprints/software-product.json): creates Home (front page) with a promise, proof and trial button, and Features, Pricing (three plans), Customers, Changelog, Blog (posts page), Contact sales, Security, Terms of service and Privacy policy pages. No plugins.
