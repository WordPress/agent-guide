---
title: Family history profile
description: What a family history site needs - people, stories, photos, family branches, privacy for living relatives - with a person post type, plugin requirements, questions to ask and a starter Blueprint.
covers: [sites, family-history, genealogy, biography, memorial, privacy, custom-post-type, taxonomy]
verified_against: "7.2"
updated: 2026-12-04
---

# Family history

A lasting home for a family's people, stories and photos, which relatives can read and add to. Privacy matters more here than on almost any other site type.

## Ask the person first

1. Public, family-only, or a mix? (Living people should usually be private.)
2. Should relatives be able to log in and add stories or photos?
3. Do you have a GEDCOM file or family tree from another service to bring in?
4. Roughly how many people and photos?
5. Is this also a memorial for someone recently lost? (Tone and comments settings change.)

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Welcome, featured ancestor or story, recent additions | Yes |
| People | Everyone, grouped by family branch | Yes |
| Person (each) | Photo, dates, places, biography, related stories | Yes |
| Stories | Posts: memories, letters, recipes, histories | Yes |
| Photos | Galleries by branch or decade | Often |
| About this project | Who maintains it, how to contribute or correct | Yes |

## Features

- **Must have:** privacy controls, a person page per individual, links between people and their stories, search.
- **Often wanted:** relatives as contributors, comments on stories (moderated), timeline by year, downloadable family tree, map of places.

## Content model

- **Person** post type: name as title, biography in content, portrait as featured image. Fields: birth date, death date, birthplace.
- **Family branch** taxonomy (by surname or line), shared by people and stories.
- **Stories** are ordinary posts, tagged with branches.
- The Blueprint creates the post type and taxonomy in a must-use plugin. Move them into a plugin for a real site.

## Privacy

- **Living people:** private or password-protected by default. Don't publish birth dates of living people. Get consent before publishing anyone living.
- **Family-only site:** require login for the whole site (a "members only" or private-site plugin), and register relatives as Subscribers (read) or Contributors (submit for review).
- Turn off search engine indexing (Settings → Reading) if the whole site is private.
- Photo files in `uploads/` are reachable by URL even when the post is private. For truly sensitive images, use a plugin that protects media files.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Members-only access | Restrict pages by role or level, login, works with page caching | Membership levels, which features are paid | "restrict content", "members only" |
| Custom roles | Create a role and set its capabilities, easy to undo | What happens to roles if the plugin is removed | "user role editor" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Backups | Database and files, copies stored off the server, a schedule, a tested restore | Where copies go, cost, or the host's own backups | "backup restore" |
| GEDCOM import and family trees | Imports and exports GEDCOM, keeps records of living people private, works with the Person post type or replaces it | Quality varies widely: test on a copy first | "gedcom", "family tree" |

## Common mistakes

- Publishing details of living relatives.
- No backups of irreplaceable photos and stories. Back up to a second location.
- Locking content into one person's account. Add a second administrator from the family.
- Huge scans uploaded as-is. Keep originals elsewhere, upload web-sized copies.

## Launch checklist

- [ ] Privacy decided and tested logged out
- [ ] At least two administrators
- [ ] Backups running and restored once
- [ ] Contribution and correction process written on the About page

## Starter Blueprint

[blueprints/family-history.json](blueprints/family-history.json): adds the Person post type and Family branch taxonomy (as a must-use plugin), creates two sample people and a story in one branch, and Home (front page), People, Stories and About pages.

## Variants

### Biography or memorial

A site about one person, often made by family after a death. Use the same pages-and-stories model, centered on one life: Home (photo, dates, a short tribute), Life story (chapters by period), Photos, Memories (moderated comments or a form so others can share stories), and service or donation details if relevant. Turn comment moderation on and close comments on old posts if spam arrives. Ask the family what must stay private, and set a plan for who keeps the site and the domain running for years. Pay for the domain and hosting several years ahead.
