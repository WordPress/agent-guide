---
title: Hotel, B&B or rental profile
description: "What a hotel, B&B, guesthouse or vacation rental needs: rooms, availability, direct booking, location, policies and reviews, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, hotel, bed-and-breakfast, vacation-rental, guesthouse, direct-booking, availability, travel]
verified_against: "7.2"
updated: 2026-12-04
---

# Hotel, B&B or rental

For places people stay: small hotels, B&Bs, guesthouses, cabins, vacation rentals. Guests want to **see the rooms, check dates and price, understand the location, and book with confidence.** Every direct booking saves the commission an online travel agency takes, so the site's job is to make booking direct easy.

## Ask the person first

1. How many rooms or units, and what are the types?
2. Do you already use a channel manager or listing sites (Booking.com, Airbnb, Vrbo)? Availability must stay in sync.
3. Should guests book and pay online, pay a deposit, or send a request?
4. What are your check-in, cancellation, child and pet policies?
5. What's nearby that guests come for?
6. Which languages and currencies do your guests use?

If they already have a channel manager or booking engine, embed its booking widget instead of adding a plugin. Two separate calendars cause double bookings.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Hero photo, date search, why stay here | Yes |
| Rooms | Each room type: photos, beds, size, amenities, price | Yes |
| Book | Availability and checkout | Yes |
| Location | Map, directions, parking, things to do | Yes |
| Policies | Check-in, cancellation, children, pets, accessibility | Yes |
| Reviews | Guest reviews or links to review sites | Often |
| Offers | Packages and direct-booking perks | Often |
| Contact | Phone, email, reception hours | Yes |

## Features

- **Must have:** an availability search on the first screen, real photos of every room, prices shown before checkout, a clear cancellation policy, secure payments, confirmation emails, mobile-first booking.
- **Often wanted:** calendar sync with listing sites (iCal), seasonal rates, minimum stays, deposits, extras (breakfast, parking), coupons, multiple languages and currencies.

## Content model

The booking plugin adds accommodation types, physical rooms, rates, seasons and bookings. Some store room types as a post type, others in their own tables. Pages hold the location and policies.

## Design

Block theme with large, honest photos. Date search in the hero. Show the price "from" on every room. Put the direct-booking benefit (best rate, free late checkout) right next to the search.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Booking and availability | Room types with real availability, rates and seasons, deposits, confirmation email, calendar sync (iCal) with booking sites, export | Payments and sync in the free version, channel manager support | "hotel booking", "vacation rental booking" |
| Payments | The person's country and currency, refunds, test mode, hosted or tokenized card fields | Built into the booking plugin or separate | "booking payments", plus their gateway |
| Booking emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Translation | Every language needed, translated menus and URLs, a language switcher, hreflang tags | Human or machine translation, stored on the site or a service, cost | "multilingual", "translation" |
| Search listing (if core isn't enough) | Titles and descriptions, Hotel or LodgingBusiness schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

Check what the free tier includes (payments, calendar sync) before promising it.

## Common mistakes

- Calendars not synced with listing sites, causing double bookings. Set up iCal sync and test it both ways.
- Hiding the price until the last step. Guests leave.
- Wrong time zone or currency in settings.
- Old or flattering-only photos that don't match the room. Bad reviews follow.
- Sending guests to an external booking page that looks nothing like the site.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Time zone, currency and seasons set; rates entered for each room type
- [ ] A full test booking: search, book, pay (test mode), confirmation email, cancel
- [ ] Calendar sync tested with every listing site
- [ ] Policies shown before payment
- [ ] Address and phone match the Google Business Profile

## Starter Blueprint

[blueprints/hotel.json](blueprints/hotel.json): no plugins. Creates Home (front page), Rooms with two room pages, Location, Policies and Contact pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
