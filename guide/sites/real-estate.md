---
title: Real estate profile
description: "What a real estate agency or agent site needs: property listings with price, beds, baths and status, search and filters, maps, valuations, agents and lead forms, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, real-estate, property-listings, realtor, estate-agent, listings, valuation, custom-post-type]
verified_against: "7.2"
updated: 2026-12-04
---

# Real estate

For agents, agencies and property managers. Buyers and renters want **to find homes that fit, see real photos and the price, and contact the agent.** Sellers want **to trust the agency and get a valuation.** Both groups are leads, so every page needs a next step.

## Ask the person first

1. Sales, rentals, or both? Residential, commercial, land?
2. How many listings, and where do they come from? Many agencies must sync with an MLS or a property portal feed.
3. Which filters matter (price, area, beds, type, status)?
4. Do you need maps, virtual tours or floor plans?
5. How should leads arrive (email, CRM, phone)?
6. Which license numbers, fair housing statements or disclosures must you show?

If listings must come from an MLS or portal feed, use a plugin or service built for that feed (often IDX). Don't copy listings by hand.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Search, featured listings, valuation call to action | Yes |
| Listings | All listings with filters (the archive) | Yes |
| Listing (each) | Photos, price, beds, baths, area, map, agent, enquiry form | Yes |
| Sell with us | Process, fees, valuation request | Yes |
| Our agents | Photo, license, areas, contact | Yes |
| Neighborhoods | Area guides | Often |
| Contact | Office, phone, hours | Yes |

## Features

- **Must have:** listings with structured fields (price, status, type, beds, baths, area, address), filters, photo galleries, an enquiry form on each listing, agent details, license and legal disclosures, fast mobile pages.
- **Often wanted:** map search, saved searches and alerts, mortgage calculator, virtual tours, open house dates, "sold" archive, MLS or portal feeds.

## Content model

A "listing" post type with taxonomies for status (For sale, For rent, Sold) and property type, and registered meta for price, beds, baths, area and address, shown with the Query Loop block. Mark a sold listing Sold instead of deleting it. Real estate plugins provide the same model with search and maps built in ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with large photos. Price, beds, baths and area in one line on every listing card. The enquiry form or agent phone number visible without scrolling on a phone.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Listings, search, agents (or the Blueprint's post type) | Listings with price, status and details, search and filters, agent profiles, export | Map provider, paid add-ons | "real estate listings", "property listings" |
| Maps | An accessible map with the address also as text, the map provider's terms and cost | | "maps" |
| Forms (leads) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Lead emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Search listing (if core isn't enough) | Titles and descriptions, listing schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Listings stored as plain pages, so they can't be filtered or searched by price or beds.
- Sold or rented listings left as "available".
- Hand-copying listings that should come from a feed, so they drift out of date.
- Missing license numbers or required disclosures.
- Enquiry forms that email an address nobody watches.

## Launch checklist

- [ ] Every listing has price, status, type, beds, baths and photos
- [ ] Filters tested with real searches
- [ ] Enquiry and valuation forms tested end to end
- [ ] License numbers and disclosures shown
- [ ] Listing feeds (if any) tested for updates and removals

## Starter Blueprint

[blueprints/real-estate.json](blueprints/real-estate.json): adds a small must-use plugin with a "listing" post type (archive at `/listings/`), Status and Property type taxonomies and price, beds, baths, area and address fields, two sample listings, and Home (front page), Sell with us, Our agents, Neighborhoods and Contact pages. Move the content model into a real plugin for production.
