---
title: Author profile
description: "What an author website needs: books with buy links for several stores, series, newsletter with a reader magnet, events, about, media kit and rights contact, with a book post type, questions to ask and a starter Blueprint."
covers: [sites, author, writer, books, novelist, book-series, newsletter, custom-post-type]
verified_against: "7.2"
updated: 2026-12-24
---

# Author

For novelists, non-fiction writers, poets and illustrators. Readers want **the books, in order, and where to buy them.** Event organizers and press want **a bio, a photo and a contact.** The newsletter is the author's most valuable asset, so every page should invite readers to join.

## Ask the person first

1. How many books, and are any in a series that must be read in order?
2. Where are they sold (stores, formats, countries)? Any direct sales?
3. Traditionally published, self-published, or both? Who's the agent or publisher contact?
4. Do you have a newsletter, and a free story or chapter to offer subscribers?
5. Do you do readings, school visits or festivals?
6. Do you want to blog, or keep news occasional?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Newest or upcoming book, buy buttons, newsletter | Yes |
| Books | All books, grouped by series, in reading order | Yes |
| Book (each) | Cover, blurb, excerpt, reviews, buy links by format | Yes |
| About | Photo, short and long bio | Yes |
| Events | Readings, signings, festivals | Often |
| Newsletter | Sign-up and what readers get | Yes |
| News | Occasional updates (the posts page) | Often |
| Contact | Readers, events, rights and permissions | Yes |

## Features

- **Must have:** a page per book with buy links for several stores and formats, series order, a newsletter sign-up with a reason to join, a downloadable author photo and bio, the agent or publisher contact.
- **Often wanted:** excerpts and audio samples, reading group guides, a media kit, direct sales of signed copies or ebooks, an events calendar, translations listed by country.

## Content model

A "book" post type with a series taxonomy and fields for publication date, publisher, ISBN and buy links, listed with the Query Loop block. Several older book-listing plugins are now closed in the directory, so a small custom post type is the safer choice ([core/data-model.md](../core/data-model.md)).

## Design

Block theme where the covers do the work. Show the newest book on the home page with buy buttons. Keep book pages consistent: cover, hook, blurb, buy buttons, then reviews and excerpt.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Selling signed copies and ebooks | The product types needed, checkout, taxes, refunds, export of orders ([online-store.md](online-store.md)) | Fees, outside account needed, payment options | "ecommerce" |
| Events and signings | Dates with time zones, a list that reads well on phones, add-to-calendar links, export | Recurring events, venues, which features are paid ([events.md](events.md)) | "event calendar" |
| Search listing (if core isn't enough) | Titles and descriptions, Book and author schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Buy links to only one store, or links that break when a store changes its URLs.
- No series reading order, so new readers start at book three.
- No newsletter, or a sign-up with no reason to join.
- Low-resolution author photos and no ready-to-paste bio.
- Book details typed differently on every page. Store them once on the book.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Every book has a cover, blurb and working buy links for each format
- [ ] Series shown in reading order
- [ ] Newsletter sign-up and reader magnet delivery tested
- [ ] Author photo and bios downloadable
- [ ] Rights and permissions contact correct

## Starter Blueprint

[blueprints/author.json](blueprints/author.json): no plugins from the directory. Adds a small must-use plugin with a "book" post type (archive at `/books/`), a Series taxonomy and publication, publisher, ISBN and buy link fields, two sample books in one series, and Home (front page), About, Events, Newsletter, Contact and News (posts page) pages. Move the content model into a real plugin for production. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
