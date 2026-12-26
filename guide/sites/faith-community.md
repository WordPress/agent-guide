---
title: Faith community profile
description: "What a church, mosque, synagogue, temple or other faith community needs: service times, plan your visit, beliefs, sermons or talks, groups, events, giving and pastoral contact, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, faith, church, mosque, synagogue, temple, sermons, giving, events, community]
verified_against: "7.2"
updated: 2026-12-24
---

# Faith community

For churches, mosques, synagogues, temples, gurdwaras and other faith communities. The most important visitor is often **someone who has never been before**, wondering when to come, what happens and whether they'll be welcome. Members want times, events, recordings and a way to give.

## Ask the person first

1. When and where do you meet? Several services, sites or languages?
2. Do you record sermons, talks or services, as audio or video?
3. Which groups and activities should people be able to find (children, youth, study, service)?
4. Do you take donations online?
5. Do you stream services live?
6. Who keeps the site up to date, and what's your photo consent policy?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Meeting times, address, Plan your visit, latest talk | Yes |
| Plan your visit | What to expect, parking, children, accessibility | Yes |
| What we believe | Beliefs and tradition in plain language | Yes |
| Sermons or talks | Recordings by series and speaker | Often |
| Groups | Groups and activities with times and places | Yes |
| Events | Upcoming events | Often |
| Give | Ways to give | Often |
| Contact | Office, pastoral care contact | Yes |

## Features

- **Must have:** service times and address on every page, a welcoming Plan your visit page, accessibility details, mobile-first layout, a pastoral care contact, a safeguarding policy where groups include children or vulnerable adults.
- **Often wanted:** sermon recordings as a podcast, live stream links, online giving with recurring gifts, an events calendar, group sign-up, a newsletter, translations.

## Content model

Pages for information. Publish sermons as podcast episodes (with a series taxonomy and the speaker in the title or a tag), so people can subscribe in any podcast app. Dedicated sermon plugins have come and gone (one popular one is now closed in the directory), so check health carefully, or use a maintained podcast plugin. Events come from an events plugin ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with warm, real photos of the community (with consent). Times and address on the first screen. Avoid insider jargon on pages meant for newcomers.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Sermons and talks as a podcast | Audio per episode, a podcast feed that apps accept (enclosures, podcast tags, artwork), series, transcripts | Audio stored on the site or a media host, listener stats | "podcast", "podcast feed" |
| Events | Dates with time zones, a list that reads well on phones, add-to-calendar links, export | Recurring events, venues, which features are paid ([events.md](events.md)) | "event calendar" |
| Online giving | One-off and recurring gifts, receipts, the person's currency and gateway, donor export | Platform fees, form on the site or hosted ([nonprofit.md](nonprofit.md)) | "donation", "online giving" |
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Translation | Every language needed, translated menus and URLs, a language switcher, hreflang tags | Human or machine translation, stored on the site or a service, cost | "multilingual", "translation" |

## Common mistakes

- Service times out of date, especially around holidays.
- A home page written for members, not for first-time visitors.
- Photos of children or congregants used without consent.
- Uploading hour-long recordings to the media library instead of a podcast or video host.
- No clear way to ask for pastoral help.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Times, address and holiday changes correct everywhere
- [ ] Plan your visit page read by someone who has never attended
- [ ] A recording plays on a phone, and the podcast feed validates
- [ ] A test gift made and refunded, if giving online
- [ ] Photo consent and safeguarding policy in place

## Starter Blueprint

[blueprints/faith-community.json](blueprints/faith-community.json): no plugins. Adds a Sermons category with two sample recordings as posts (with an audio player), and creates Home (front page) with meeting times, Sermons, Plan your visit, What we believe, Groups, Events, Give and Contact pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
