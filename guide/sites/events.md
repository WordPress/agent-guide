---
title: Events or conference profile
description: "What an events or conference site needs: dates, schedule, speakers, tickets, venue and travel, code of conduct and sponsors, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, events, conference, meetup, festival, schedule, tickets, speakers, sponsors, code-of-conduct]
verified_against: "7.2"
updated: 2026-12-04
---

# Events or conference

For conferences, festivals, meetups and event series. Visitors want **the date, the place, what's on, who's speaking, and how to get a ticket.** The site's job is ticket sales and a smooth day, then a record of what happened.

## Ask the person first

1. One event, a yearly event, or a series of many events?
2. Free or paid tickets? Several ticket types? Do you already use a ticketing service?
3. How many sessions and tracks? Who updates the schedule as it changes?
4. Do you need a call for speakers, volunteer sign-up or sponsor packages?
5. In person, online, or hybrid? Will talks be recorded?
6. Do you have a code of conduct and someone responsible for it?

If they use an external ticketing service they're happy with, link to it or embed its widget. Keep one source of truth for ticket counts.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Name, date, place, Get tickets, headline speakers | Yes |
| Schedule | Sessions by time and track | Yes |
| Speakers | Photo, bio and talk for each speaker | Yes |
| Tickets | Types, prices, what's included, refunds | Yes |
| Venue and travel | Address, map, accessibility, transport, hotels | Yes |
| Code of conduct | Expected behavior and how to report a problem | Yes |
| Sponsors | Logos and packages | Often |
| Call for speakers | Proposal form and deadlines | Often |
| FAQ | Recordings, discounts, food, childcare | Often |

## Features

- **Must have:** date and location on every page, a schedule that's easy to read on a phone, ticket sales with confirmation emails, accessibility information, a code of conduct with a contact, time zones shown for online events.
- **Often wanted:** add-to-calendar links, speaker proposals, volunteer sign-up, sponsor packages, live stream links, recordings after the event, past years kept as an archive.

## Content model

Events plugins often store dates in their own tables. Create events through the plugin's editor or its documented functions, not by writing post meta directly. For a single conference, add a "speaker" post type linked to sessions ([core/data-model.md](../core/data-model.md)). For a yearly event, keep past years at their own URLs (`/2026/`) rather than overwriting them.

## Design

Block theme with the event date and Get tickets button in the header. The schedule should work as a simple list on phones. Show speaker faces early: people buy tickets for speakers.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Events and schedule | Dates with time zones, sessions and tracks, venues, a schedule that reads well on a phone, add-to-calendar links, export | Recurring events, speaker profiles, keeping past years, which features are paid | "event calendar", "conference schedule" |
| Tickets (if paid or capped) | Ticket types and limits, confirmation email, refunds, test mode, attendee export | Built into the events plugin or a separate store, fees, check-in at the door | "event tickets" |
| Forms (speaker proposals and volunteers) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Attendee emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |

Ticketing, recurring events and attendee check-in are often paid add-ons. Confirm each must-have is in the free version before promising it.

## Common mistakes

- No time zone on an online or international event.
- Schedule published as an image or PDF, which is unreadable on phones and by screen readers.
- Overwriting last year's site, losing the record and the links pointing at it.
- No code of conduct, or one with no named contact.
- Ticket emails that land in spam on the morning of the event.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Date, time zone and venue identical everywhere
- [ ] A test ticket purchased (test mode), confirmation email received, refund tested
- [ ] Schedule checked on a phone and with a screen reader
- [ ] Code of conduct linked in the footer with a reporting contact
- [ ] Accessibility details for the venue published

## Starter Blueprint

[blueprints/events.json](blueprints/events.json): no plugins. Creates Home (front page), Schedule (three sample sessions as a list), Speakers, Tickets, Venue and travel, Code of conduct, Sponsors and FAQ pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.

## Variants

### Wedding or event

A one-off personal event (wedding, anniversary, reunion). Much simpler than a conference: Home (names, date, place), Schedule, Travel and stay, RSVP (a form with guest names, meal choices, dietary needs), Registry or gifts, FAQ, Photos after the day. Use a forms plugin for RSVPs instead of an events plugin. Discourage search engines (Settings → Reading) or password-protect pages that show addresses and schedules. Plan what happens after the event: keep it as a photo album or take it down.
