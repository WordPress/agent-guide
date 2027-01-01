---
title: Professional services profile
description: "What a professional services firm needs (law, accounting, consulting, architecture): services, people, results, insights, consultation requests and regulatory details, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, professional-services, law-firm, accountant, consultant, lead-generation, case-studies, compliance]
verified_against: "7.2"
updated: 2026-12-29
---

# Professional services

For firms that sell expertise: law, accounting, financial planning, consulting, architecture, engineering, agencies. Buyers are cautious and comparing options. They want to know **can you solve my kind of problem, who will I work with, have you done it before, and what will it cost.** The goal is qualified consultation requests.

## Ask the person first

1. Which services do you offer, and which bring in the best clients?
2. Who is your ideal client (size, industry, location)?
3. How do you charge: fixed fees, hourly, retainers? Can you publish any prices?
4. Do you have case studies or testimonials you're allowed to share?
5. Are you regulated? Which registration numbers, disclaimers or advertising rules apply?
6. Should people book a call directly, or send an enquiry first?

Lawyers, accountants and financial advisers often have advertising and confidentiality rules. Ask what must appear on the site and what can't be said (for example, guaranteeing outcomes).

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Who you help, what you do, a result, Book a consultation | Yes |
| Services | One child page per service or practice area | Yes |
| Our people | Photo, role, qualifications for each person | Yes |
| Results | Case studies and testimonials (with permission) | Yes |
| Insights | Articles that show expertise (the posts page) | Often |
| Contact | Consultation request form, address, phone | Yes |
| Legal and regulatory | Registration numbers, regulator, complaints, disclaimers | Yes, if regulated |

## Features

- **Must have:** clear service pages, real people with photos, a short consultation form, fast mobile pages, the firm's legal details, a privacy policy, a warning not to send confidential information through the form.
- **Often wanted:** booking a call directly, downloadable guides in exchange for an email, a newsletter, client portal links, multiple office locations.

## Content model

Pages for services and people, posts for insights. For larger firms, a "team member" post type with a practice-area taxonomy lets service pages list the right people automatically with a Query Loop ([core/data-model.md](../core/data-model.md)).

## Design

Calm, credible block theme. Real photos of the team, not stock handshakes. Put the consultation button in the header. Each service page ends with a call to action and the relevant people.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Forms (consultation requests) | Accessible labels and error messages, spam protection, entries saved on the site, an email notice, export | Where entries are stored, file uploads, which features are paid | "contact form", "form builder" |
| Booking a time | See [appointments.md](appointments.md) | | "appointment booking" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Form emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Search listing (if core isn't enough) | Titles and descriptions, LocalBusiness schema or a specific type such as LegalService or AccountingService | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Vague service pages ("We provide solutions"). Name the problem and the client.
- No people. Clients hire people, not logos.
- Forms that invite confidential details, or store them unencrypted for years. Ask for the minimum and say what not to send.
- Case studies or client names published without permission.
- Missing regulatory details that the firm is required to show.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Every service has its own page with a clear next step
- [ ] Consultation form tested, emails arrive, and form entries are kept only as long as needed
- [ ] Regulatory details, disclaimers and privacy policy checked by the firm
- [ ] Permission recorded for every testimonial and case study
- [ ] Name, address and phone match the Google Business Profile

## Starter Blueprint

[blueprints/professional-services.json](blueprints/professional-services.json): no plugins. Creates Home (front page), a Services page with three child pages, and Our people, Results, Insights (posts page, with a sample article), Contact and Legal and regulatory pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
