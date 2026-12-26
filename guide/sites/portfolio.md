---
title: Portfolio profile
description: What a portfolio of work needs - projects, case studies, about, contact - with a project post type, plugin requirements, questions to ask and a starter Blueprint.
covers: [sites, portfolio, projects, case-studies, photographer, designer, freelancer, custom-post-type]
verified_against: "7.2"
updated: 2026-12-24
---

# Portfolio of work

Shows someone's best work so the right people get in touch: clients, employers, galleries. Quality over quantity: 6–12 strong projects beat 50 thumbnails.

## Ask the person first

1. Who should hire or contact you after seeing this, and what should they do next (email, book a call, buy)?
2. What kind of work: images, video, writing, code, physical objects?
3. Do projects need a full case study (problem, process, result) or just images and a caption?
4. Do you want to sell anything (prints, services, downloads)?
5. Any work under NDA that must stay private or password-protected?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Name, what you do in one line, best 3–6 projects | Yes |
| Work | All projects, filterable by type | Yes |
| Project (each) | Images, the story, role, client, results | Yes |
| About | Photo, background, clients or awards | Yes |
| Contact | Form or email, availability | Yes |
| Services / pricing | What you offer | If freelance |

## Features

- **Must have:** fast-loading images, a clear contact call-to-action on every page, mobile layout.
- **Often wanted:** filter by project type, testimonials, client logos, a blog or notes, a shop for prints.

## Content model

A **Project** post type with a **Project type** taxonomy (Branding, Web, Photography…) and fields for client, year and role. Shown with the Query Loop block on Home and Work. The Blueprint creates both in a small must-use plugin. Move this into a proper plugin for a real site ([core/hooks-and-plugins.md](../core/hooks-and-plugins.md)).

## Design

Minimal block theme so the work stands out. Large featured images, generous white space. Gallery and Cover blocks for project pages. Use the Site Editor to make an `archive-project` and `single-project` template.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Forms (contact) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Selling prints or services | The product types needed, checkout, taxes, refunds, export of orders ([online-store.md](online-store.md)) | Fees, outside account needed, payment options | "ecommerce" |
| Search listing (if core isn't enough) | Titles and descriptions, image and creative work schema | Duplicate markup with the theme, which features are paid | "seo", "schema" |

Most portfolios need no other plugins. Core blocks handle galleries, video and filtering by taxonomy.

## Common mistakes

- Huge unoptimized images. Upload around 2,000 px wide; WordPress makes the smaller sizes.
- No words. A sentence or two on each project helps search, AI assistants and clients.
- Contact details hidden on one page.
- Showing everything. Curate.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Every project has a featured image, alt text and a short description
- [ ] Contact form tested, emails arrive
- [ ] Private work password-protected or removed
- [ ] Looks right on a phone

## Starter Blueprint

[blueprints/portfolio.json](blueprints/portfolio.json): adds the Project post type and Project type taxonomy (as a must-use plugin), creates three sample projects, and Home (front page, showing projects), About and Contact pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.

## Variants

### Photographer

Same profile, with these changes. Ask which kind of photography (weddings, portraits, commercial, fine art) and whether clients book sessions or buy prints. Lead with full-width galleries grouped by type, and add a Pricing or Packages page and a booking or enquiry form ([appointments.md](appointments.md) for session booking). Deliver client galleries privately (password-protected pages or a proofing service), never on public pages. Sell prints with a commerce plugin ([online-store.md](online-store.md)). Serve images at the right size (WordPress makes responsive sizes automatically) and keep full-resolution originals off the site. Watermarks are optional; good captions and metadata matter more.

### Artist or designer

Same profile, with these changes. Group work by series or medium, with year, medium, size and availability on each piece. Add an Exhibitions or CV page (shows, awards, collections) and a Commissions page. If selling originals or prints, use a commerce plugin with one-of-a-kind stock (quantity 1). Designers should write case studies (brief, process, result) instead of image grids alone.
