---
title: Podcast profile
description: "What a podcast site needs: episodes with show notes and transcripts, a valid podcast RSS feed, subscribe links, guests and sponsors, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, podcast, audio, rss, episodes, show-notes, transcripts, apple-podcasts, spotify]
verified_against: "7.2"
updated: 2026-12-24
---

# Podcast

The home of a show: every episode with show notes, a feed that podcast apps read, and links to subscribe. WordPress can publish the podcast RSS feed itself, so the show isn't locked into one hosting service. Visitors want to **play an episode now and subscribe in their app.**

## Ask the person first

1. Is the show already published somewhere? Moving an existing feed needs a redirect, so subscribers aren't lost.
2. Where will the audio files be stored? A podcast host or object storage, not usually the WordPress media library.
3. How often do episodes come out, and do you have transcripts?
4. One show or several?
5. Do you have sponsors, a membership or listener support?
6. Video episodes too?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | What the show is, latest episode player, subscribe links | Yes |
| Episodes | All episodes, newest first | Yes |
| Episode (each) | Player, show notes, links, transcript | Yes |
| About the show | Hosts, topic, schedule | Yes |
| Be a guest | Who you're looking for, how to pitch | Often |
| Sponsors or support | Sponsorship or listener support | Often |
| Contact | Listener, guest and sponsor email | Yes |

## Features

- **Must have:** a valid podcast RSS feed (title, artwork, category, author, explicit flag, enclosure for each episode), an audio player on every episode, subscribe links for the main apps, show notes.
- **Often wanted:** transcripts, chapters, guest pages, episode seasons, an email list, sponsor messages, private member feeds.

## Content model

A podcast plugin adds an episode post type or uses posts, stores the audio file and duration as meta, and serves a podcast feed. Core RSS alone lacks the tags podcast directories need. Episodes are posts, so show notes use normal blocks and can be searched.

## Design

Block theme with the latest episode and its player at the top of the home page. Square cover art at the size apps require (check the directory's current spec). Subscribe buttons near every player.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Episodes and podcast feed | Audio per episode, a feed that podcast directories accept (enclosures, podcast tags, artwork), series, transcripts | Audio stored on the site or a media host, listener stats | "podcast", "podcast feed" |
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Sponsorship or memberships | Levels, recurring payments, cancellation, export | Fees | "membership subscriptions" |
| Search listing (if core isn't enough) | Titles and descriptions, podcast and episode schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Uploading large audio files to the media library, filling up hosting and slowing backups.
- Changing the feed URL without a permanent redirect, which loses subscribers.
- No transcripts. They help deaf listeners, search engines and AI assistants.
- Missing feed fields (artwork, category, explicit flag), so a directory rejects the show.
- Subscribe links that point to the wrong app listings.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] The podcast plugin's feed validated with a podcast feed validator
- [ ] Cover art meets the directories' current size rules
- [ ] Show submitted to the main directories; subscribe links updated
- [ ] One episode played on a phone from the site and from an app
- [ ] Transcripts published for new episodes

## Starter Blueprint

[blueprints/podcast.json](blueprints/podcast.json): no plugins. Adds an Episodes category with two sample episodes (audio player and show notes), and creates Home (front page), About the show, Be a guest and Contact pages. Replace the example audio URLs with real files before submitting a feed. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
