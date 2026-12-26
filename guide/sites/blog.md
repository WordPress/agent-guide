---
title: Blog profile
description: "What a blog needs: posts, categories, an about page, email subscriptions, comments and search visibility, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, blog, posts, categories, newsletter, comments, rss, writing]
verified_against: "7.2"
updated: 2026-12-04
---

# Blog

A place to publish writing regularly and build a group of readers who come back. WordPress started as blogging software, so almost everything a blog needs is built in: posts, categories, tags, authors, scheduling, revisions, comments and RSS.

## Ask the person first

1. What will you write about, and who is it for? One clear topic grows faster than many.
2. How often will you publish? This sets expectations for subscribers.
3. Do you want readers to subscribe by email? Free only, or paid tiers too?
4. Comments on or off? If on, who moderates them?
5. One author or several?
6. Do you plan to earn from it (ads, sponsors, paid subscriptions, affiliate links)?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | What the blog is about, latest posts, subscribe button | Yes |
| Blog (posts page) | All posts, newest first, paged | Yes |
| Post (each) | The writing, date, author, categories, related posts | Yes |
| About | Who writes it and why readers should trust them | Yes |
| Subscribe | Email sign-up | Often |
| Contact | Form or email | Often |
| Category archives | Built in. Link the main categories in the menu | Yes |

## Features

- **Must have:** readable typography on phones, fast pages, categories (a handful, not dozens), search, RSS (built in), an author box or byline, social sharing images (featured image on every post).
- **Often wanted:** email subscriptions, comments with spam protection, related posts, series or reading lists, scheduled posts, a newsletter archive, paid subscriptions.

## Content model

Core posts, categories and tags are enough. Use categories for the few main topics and tags for details. For a series, use a tag or category per series and a Query Loop block on a page. Guest authors are WordPress users with the Author or Contributor role ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with strong reading typography (Twenty Twenty-Five works well). Line length around 60 to 75 characters. Put the subscribe call to action at the end of every post (a synced pattern in the single post template). Keep the sidebar empty or short: readers come to read.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Email subscriptions and newsletters | Double opt-in, email each new post, one-click unsubscribe, export of subscribers | Paid tiers, sending cost ([newsletter.md](newsletter.md)) | "email subscription", "newsletter" |
| Analytics | Page views and sources, privacy-friendly settings, consent where the law requires it | Data kept on the site or sent to a service | "analytics", "statistics" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Search listing (if core isn't enough) | Titles and descriptions, social previews | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Too many categories, or every post in "Uncategorized". Rename the default category.
- No email sign-up. Social reach comes and goes. An email list is the readership the writer owns.
- Comments open with no moderation or spam filter.
- Huge uncompressed images that make posts slow on phones.
- Changing the permalink structure after launch without redirects. Choose `/%postname%/` on day one.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Permalinks set to post name, default category renamed
- [ ] About page written, with a photo
- [ ] Subscribe form tested: sign up, confirm, receive a new post
- [ ] Comment moderation and spam filtering on (or comments off)
- [ ] Site icon, featured images and social previews checked
- [ ] Settings → Reading: search engines allowed

## Starter Blueprint

[blueprints/blog.json](blueprints/blog.json): no plugins. Sets the site name and post-name permalinks, creates Ideas, How-to and Life categories with three sample posts, a Home page (front page) with latest posts and a subscribe button, a Blog posts page, and About, Subscribe and Contact pages. Comments are open with moderation on. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
