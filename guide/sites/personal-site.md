---
title: Personal site profile
description: "What a personal website needs: who you are, what you do, writing, projects, a now page and a way to get in touch, with questions to ask and a starter Blueprint."
covers: [sites, personal-site, about-me, homepage, indieweb, now-page, writing]
verified_against: "7.2"
updated: 2026-12-24
---

# Personal site

A home on the web that a person owns: who they are, what they do, what they write and make, and how to reach them. It outlasts any social network. Visitors usually arrive from a link or a search for the person's name and want to **confirm who this is and find the one thing they came for.**

## Ask the person first

1. Who visits your site, and what should they do next (read, hire you, follow, get in touch)?
2. Do you want to write posts, or is it mostly a few pages?
3. What do you want to show: projects, talks, publications, photos?
4. Do you have a domain in your own name? Owning it is what makes the site yours.
5. How much do you want to share publicly about yourself and your location?

If it's mainly work samples, use [portfolio.md](portfolio.md). If it's mainly writing, use [blog.md](blog.md).

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Name, photo, one-line intro, the main link | Yes |
| About | The longer story, in the first person | Yes |
| Writing | Posts, newest first | If they write |
| Projects | Things made, with links | Often |
| Now | What they're focused on at the moment, with a date | Often |
| Contact | Best way to reach them | Yes |

## Features

- **Must have:** the person's name and photo, a clear one-line intro, fast loading, links to their other profiles, a way to contact them that doesn't expose a home address.
- **Often wanted:** writing with RSS, an email subscription, a talks or publications list, a photo stream, a "now" page.

## Content model

Pages and posts are enough. Add a "project" post type only if the list grows long ([portfolio.md](portfolio.md) has the model). Use the site's own RSS feed to syndicate posts to other places, so the site stays the original.

## Design

A simple block theme with generous typography. Keep the navigation to 4 or 5 items. The site title is the person's name. Add social links with the Social Icons block, and `rel="me"` links to profiles so other services can verify the site.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Email subscription | Double opt-in, email each new post, unsubscribe, export | Sending cost ([newsletter.md](newsletter.md)) | "email subscription" |
| Forms (contact) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Analytics | Page views and sources, privacy-friendly settings, consent where the law requires it | Data kept on the site or sent to a service | "analytics", "statistics" |

Most personal sites need no plugins at all. Fewer plugins means less to update.

## Common mistakes

- Using a subdomain of a free service instead of the person's own domain, so the address can't move with them.
- Publishing a personal email address or home address. Use a form.
- An About page written in the third person like a press release, when the site is the person speaking.
- A "Now" page that hasn't changed in years. Show the date it was updated.

## Launch checklist

- [ ] Site title is the person's name; site icon set
- [ ] Contact method tested
- [ ] Social links and `rel="me"` profile links work
- [ ] Settings → Reading: search engines allowed
- [ ] Nothing private (address, phone, family details) published by accident

## Starter Blueprint

[blueprints/personal-site.json](blueprints/personal-site.json): creates Home (front page) with an intro and recent writing, a Writing posts page with two sample posts, and About, Now (dated), Projects and Contact pages. No plugins.

## Variants

### Business card or link in bio

A single page that links to everything else, often from a social profile. Make the Home page the whole site: photo, name, one line, and a column of large buttons (Buttons block) to each destination, newest or most important first. No menus, no posts. Keep it fast and update the links in one place. Use the site's own domain so the link outlives any social network.

### Resume or CV

Same profile, with the About page replaced by a CV page: summary, experience (role, organization, dates, results), skills, education, and links to work samples ([portfolio.md](portfolio.md)). Write it as HTML text, with a PDF download as an extra, so search engines and AI assistants can read it. Leave out the home address, phone number and date of birth. A contact form is enough.
