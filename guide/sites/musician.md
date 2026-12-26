---
title: Musician or band profile
description: "What a musician or band site needs: latest release, streaming links, tour dates, videos, mailing list, merch and an electronic press kit, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, musician, band, music, tour-dates, press-kit, epk, merch, mailing-list]
verified_against: "7.2"
updated: 2026-12-04
---

# Musician or band

The official home for an artist: the one place fans, promoters and press can trust. Fans want **the new music, the next show near them, and merch.** Promoters and press want **a bio, photos and a booking contact.** Streaming services and social profiles come and go; the site and the mailing list stay.

## Ask the person first

1. What's the latest release, and where is it streaming and for sale?
2. Do you tour? Who keeps tour dates up to date?
3. Do you sell merch or music directly?
4. Do you have a mailing list, and how do you reach fans now?
5. Who handles booking, press and management?
6. Do you have high-resolution photos and a short and long bio?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Latest release, next shows, mailing list | Yes |
| Music | Releases with players and links | Yes |
| Tour | Upcoming dates with ticket links (events archive) | If touring |
| Videos | Embedded videos | Often |
| About | Story and members | Yes |
| Shop | Merch and music | Often |
| Mailing list | Sign-up with a reason to join | Yes |
| Press kit | Bios, photos, logos, rider, quotes, contacts | Yes |
| Contact | Booking, press, management | Yes |

## Features

- **Must have:** streaming and store links for every release, embedded players, current tour dates with ticket links, a mailing list sign-up, a press kit with downloadable photos, contacts by role, fast mobile pages.
- **Often wanted:** a merch store, presale codes for subscribers, a lyrics page, a photo gallery, fan club or membership, past shows archive.

## Content model

Pages for releases (or a "release" post type if there are many), events for tour dates, and posts for news. Older dedicated gig-listing plugins have closed, so use a maintained events plugin for tour dates ([core/data-model.md](../core/data-model.md)).

## Design

Block theme that carries the release artwork and the artist's look. Put the newest release and the next show on the first screen. Embed players from streaming services rather than hosting audio files.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Tour dates | Dates with time zones, a list that reads well on phones, add-to-calendar links, export | Recurring events, venues, which features are paid ([events.md](events.md)) | "event calendar" |
| Selling merch and music | The product types needed, checkout, taxes, refunds, export of orders ([online-store.md](online-store.md)) | Fees, outside account needed, payment options | "ecommerce" |
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Forms (booking enquiries) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Search listing (if core isn't enough) | Titles and descriptions, event and music schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Past shows still listed as upcoming, or no dates at all during a tour.
- Huge autoplaying video or audio on the home page.
- No press kit, so promoters pull old photos from search.
- Relying on social media alone, with no mailing list.
- Broken streaming links after a release moves labels or distributors.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Every release links to the main streaming services and stores
- [ ] Tour dates current, with working ticket links and time zones
- [ ] Press kit photos download at full resolution
- [ ] Mailing list sign-up tested
- [ ] Contacts correct for booking, press and management

## Starter Blueprint

[blueprints/musician.json](blueprints/musician.json): no plugins. Creates Home (front page) with the latest release and mailing list link, Tour dates (two sample shows), and Music, Videos, About, Mailing list, Press kit and Contact pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
