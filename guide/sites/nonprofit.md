---
title: Nonprofit or charity profile
description: "What a nonprofit or charity needs: mission, programs, impact, online donations, volunteering, events, news and transparency, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, nonprofit, charity, donations, volunteers, fundraising, events, transparency]
verified_against: "7.2"
updated: 2026-12-04
---

# Nonprofit or charity

Explains a cause, proves the organization gets results, and turns visitors into donors, volunteers and advocates. Visitors want to know **what you do, whether it works, and how to help.** The Donate button is the most important link on the site.

## Ask the person first

1. What's the mission, in one sentence, and who do you serve?
2. Do you take donations online today? One-off, monthly, or both? Which country are you registered in?
3. Do you need donation receipts for tax purposes, or schemes like Gift Aid in the UK?
4. Do you recruit volunteers or run events?
5. Who will post news and update impact numbers?
6. Which languages do your supporters and the people you serve speak?

Tax-deductibility, receipts and fundraising rules depend on the country and the organization's legal status. Have the person confirm the wording on the Donate page.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Mission, one strong number, Donate button, ways to help | Yes |
| Our work | Programs, where and how | Yes |
| Impact | Results, stories and photos (with consent) | Yes |
| Donate | Donation form, suggested amounts, monthly option | Yes |
| Get involved | Volunteer, fundraise, partner | Yes |
| About us | History, team, board | Yes |
| Transparency | Registration number, annual reports, accounts | Yes |
| News | Updates (the posts page) | Often |
| Events | Upcoming events and sign-up | If they run events |
| Contact | Address, email, media contact | Yes |

## Features

- **Must have:** a Donate button in the header, an on-site donation form with suggested amounts and a monthly option, automatic receipts, the charity's registration number in the footer, accessible design (WCAG AA), a privacy policy covering donor data.
- **Often wanted:** fundraising campaigns with goals, peer-to-peer fundraising, volunteer sign-up, events with registration, a newsletter, multiple languages.

## Content model

Pages for programs and policies, posts for news. A donations plugin adds forms, donors and donations, usually in its own tables. For many programs or projects, add a "program" post type with a region taxonomy ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with real photography of the work (with consent, and with dignity for the people shown). Lead with outcomes, not need alone. Show what a gift does ("$25 tests one school's water for a year"). Keep the donation form short and on your own site.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Donations | One-off and recurring gifts, receipts, the person's currency and gateway, donor export, gift aid or tax rules where needed | Platform fees, form on the site or hosted | "donation", "fundraising" |
| Events | Dates with time zones, a list that reads well on phones, add-to-calendar links, export | Recurring events, venues, which features are paid ([events.md](events.md)) | "event calendar" |
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Forms (volunteers and contact) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Receipts that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Translation | Every language needed, translated menus and URLs, a language switcher, hreflang tags | Human or machine translation, stored on the site or a service, cost | "multilingual", "translation" |

## Common mistakes

- Sending donors to an external page that looks nothing like the site. On-site forms convert better and build trust.
- No monthly option. Recurring donors give far more over time.
- Out-of-date impact numbers and years-old news. Stale sites look inactive.
- Photos used without consent, or that show people without dignity.
- Missing registration number, reports or a privacy policy, which makes donors and grant makers hesitate.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Payment gateway connected; a test donation made and refunded, receipt received
- [ ] Receipt wording checked against the country's rules
- [ ] Registration number and contact details in the footer
- [ ] Accessibility checked (contrast, headings, alt text, keyboard)
- [ ] Privacy policy covers donor data

## Starter Blueprint

[blueprints/nonprofit.json](blueprints/nonprofit.json): no plugins. Creates Home (front page) with a Donate button and "how your gift helps" amounts, and Our work, Impact, Donate, Get involved, About us, Transparency, Contact and News (posts page) pages with one sample news post. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
