---
title: Local government profile
description: "What a town, city or county council site needs: task-based service pages, search, report a problem, meetings and minutes, documents, news, accessibility statement and emergency contacts, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, local-government, council, municipality, public-sector, accessibility, services, meetings, documents]
verified_against: "7.2"
updated: 2026-12-04
---

# Local government

For town, city, county and regional councils and other public bodies. Residents come to **do a task**: check a bin day, pay or apply for something, report a problem, find a meeting. Most never browse. Public sector sites usually have legal accessibility duties, so accessibility is a requirement, not an extra.

## Ask the person first

1. Which services do residents use most? (Ask for search logs or call center data.)
2. Which tasks can be done online today, and in which systems (payments, permits, planning)?
3. What accessibility standard applies by law (often WCAG 2.2 AA)?
4. Which languages must you support?
5. How are meetings, agendas and minutes published now?
6. Who approves content, and how fast must emergency notices go up?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Search, top tasks, emergency banner when needed | Yes |
| Services | One page per task, named the way residents search | Yes |
| Report a problem | Potholes, lights, graffiti, missed bins | Yes |
| Meetings | Dates, agendas, minutes, recordings | Yes |
| Documents | Budgets, plans, policies, reports | Yes |
| News | Announcements (the posts page) | Yes |
| Accessibility statement | Standard met, known issues, contact | Yes |
| Contact | Phone, hours, address, emergency numbers | Yes |

## Features

- **Must have:** fast site search, one task per page, plain language, WCAG AA accessibility, an accessibility statement, emergency notices that can go up in minutes, accessible HTML documents (PDF as an extra), a privacy policy, translations where required.
- **Often wanted:** links to online payments and applications, service status (bins, roads), meeting livestreams, consultations, a newsletter, an open data page.

## Content model

Nested pages for services (Services → Bins and recycling), posts for news, events or child pages for meetings, and a documents list. Name pages after tasks ("Apply for a parking permit"), not departments ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with large text, strong contrast and a visible focus outline. Search on every page. Avoid carousels, images of text and PDFs as the only format. Test with a keyboard and a screen reader.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Forms (report a problem and other requests) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Accessibility fixes (only for gaps the theme can't fix) | Fixes real issues such as skip links and focus styles. Never an overlay that claims to make the site compliant | | "accessibility" |
| Better search | Searches what people look for (custom fields included), ranks by relevance, works with the theme's search | Index size, which features are paid | "search relevance" |
| Documents list | Lists files with title, date and type, HTML first with files as extras, search and filter | | "document library" |
| Meetings and events | Dates with time zones, a list that reads well on phones, add-to-calendar links, export | Recurring events, venues, which features are paid ([events.md](events.md)) | "event calendar" |
| Translation | Every language needed, translated menus and URLs, a language switcher, hreflang tags | Human or machine translation, stored on the site or a service, cost | "multilingual", "translation" |

## Common mistakes

- Pages organized by department, so residents can't find tasks.
- Key information only in PDFs, which are hard to read on phones and with screen readers.
- No accessibility statement, or one that's out of date.
- Forms that collect more personal data than the task needs.
- Emergency notices that need a developer to publish.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Top 10 tasks findable from the home page and search
- [ ] Accessibility audit done (automated plus keyboard and screen reader)
- [ ] Accessibility statement and privacy policy published
- [ ] Emergency banner tested by a non-technical editor
- [ ] Report a problem form tested and routed to the right team

## Starter Blueprint

[blueprints/local-government.json](blueprints/local-government.json): no plugins. Creates a search-first Home (front page) with top tasks, a Services section with three task pages, and Report a problem, Meetings, Documents, Accessibility statement, Contact and News (posts page) pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
