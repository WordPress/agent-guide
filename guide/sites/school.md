---
title: School profile
description: "What a school website needs: admissions, term dates and calendar, news, information for parents, staff, required policies, safeguarding and accessibility, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, school, education, admissions, parents, calendar, policies, safeguarding, accessibility]
verified_against: "7.2"
updated: 2026-12-04
---

# School

For schools, nurseries and colleges. Three groups use the site: **prospective families** deciding whether to apply, **current parents** looking for dates and letters, and **inspectors and regulators** checking required information. Each needs to find their part in one click.

## Ask the person first

1. What type and age range of school, and which country? Many countries require schools to publish specific information.
2. Who will update news, dates and letters, and how often?
3. How do admissions work, and when are open days?
4. Do you need a calendar, newsletters, or a parent login area?
5. What's your photo consent policy for pupils?
6. Which languages do families speak?

Ask the school for its required-information list (policies, results, inspection reports, funding statements). Missing items can fail an inspection.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Who you are, admissions, quick links for parents | Yes |
| About us | Ethos, history, inspection results | Yes |
| Admissions | How and when to apply, open days | Yes |
| Term dates | Calendar of terms, holidays and events | Yes |
| Parents | Letters, uniform, meals, clubs, absence reporting | Yes |
| Our staff | Leadership and teachers | Often |
| Policies | Safeguarding, behavior, special needs, complaints, privacy | Yes |
| News | School life (the posts page) | Often |
| Contact | Address, phone, office hours, safeguarding lead | Yes |

## Features

- **Must have:** term dates that are always current, a clear safeguarding contact, required policies as accessible pages or documents, accessibility (WCAG AA), a privacy policy, mobile-first layout, no pupil photos without consent.
- **Often wanted:** an events calendar, newsletters by email, translations, a parent-only area, online forms (absence, trips), class pages.

## Content model

Pages for information, posts for news, and events from an events plugin for term dates and open evenings. Group letters and policies as child pages or a documents list. Keep pupil information off the public site ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with quick links (Term dates, Letters, Report an absence) on the home page. Large text, strong contrast and plain language. Real photos of school life, with consent.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Calendar and term dates | Dates with time zones, a list that reads well on phones, add-to-calendar links, export | Recurring events, venues, which features are paid ([events.md](events.md)) | "event calendar" |
| Accessibility fixes (only for gaps the theme can't fix) | Fixes real issues such as skip links and focus styles. Never an overlay that claims to make the site compliant | | "accessibility" |
| Forms (absence and enquiries) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Newsletter to parents | Double opt-in, unsubscribe, segments by class or year | Sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Translation | Every language needed, translated menus and URLs, a language switcher, hreflang tags | Human or machine translation, stored on the site or a service, cost | "multilingual", "translation" |
| Parent-only pages | Restrict pages by role or level, login, works with page caching | Membership levels, which features are paid | "restrict content", "members only" |

## Common mistakes

- Last year's term dates still on the site.
- Required policies missing, out of date, or only as scanned PDFs.
- Pupil photos or full names published without consent.
- Using forms to collect sensitive pupil information over email.
- Important updates buried in news posts instead of the Parents page.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Required-information list checked item by item
- [ ] Term dates current for the whole year
- [ ] Safeguarding contact on the Contact and Policies pages
- [ ] Accessibility checked (contrast, headings, alt text, keyboard)
- [ ] Photo consent confirmed for every pupil photo

## Starter Blueprint

[blueprints/school.json](blueprints/school.json): no plugins. Creates Home (front page), About us, Admissions, Term dates (sample dates as a list), Parents, Our staff, Policies, Contact and News (posts page, with a sample post) pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
