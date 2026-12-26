---
title: Membership community profile
description: "What a membership community needs: sign-up, profiles, forums or groups, members-only content, moderation and optional paid membership, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, membership, community, forums, bbpress, buddypress, registration, moderation, paid-membership]
verified_against: "7.2"
updated: 2026-12-04
---

# Membership community

Brings people with a shared interest together in a space the organizer owns: forums, member profiles, groups, events and members-only content, free or paid. Visitors want to know **who's here, what members get, what it costs, and whether it's a safe, friendly place.**

## Ask the person first

1. Who is the community for, and what will members do together (ask questions, share work, meet up)?
2. Free, paid, or a free tier plus paid extras?
3. Forums, groups, activity feeds, member directory, or a mix?
4. Who moderates, and what are the rules?
5. Should anyone be able to join, or do you approve members?
6. How many members do you expect in the first year? Busy communities need stronger hosting.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Who it's for, what members get, Join button, recent activity | Yes |
| Join | Benefits, price, sign-up | Yes |
| Forums | Forum index (bbPress) | If forums |
| Members | Member directory | Often |
| Code of conduct | Rules, reporting, moderation | Yes |
| About | Who runs it and why | Yes |
| Account | Profile, email, password, cancel membership | Yes |

## Features

- **Must have:** registration with spam protection, a code of conduct, moderation tools, email notifications that arrive, profile and account settings, a way to leave and delete an account, privacy settings for members.
- **Often wanted:** paid membership levels, members-only pages, groups, private messages, events for members, a weekly digest email.

## Content model

bbPress adds forum, topic and reply post types. BuddyPress adds profiles, groups and activity in its own tables. Membership plugins add levels and restrict pages or posts by level. Members are WordPress users with the Subscriber role, so keep them out of wp-admin (see [../apps/auth.md](../apps/auth.md)).

## Design

Block theme with a clear Join button and the code of conduct linked in the footer. Show real activity on the home page so the community feels alive. Keep sign-up to the fewest fields.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Forums | Forums, topics and replies, moderation, spam control | [bbPress](https://wordpress.org/plugins/bbpress/) is a WordPress community project. Check its health like any other | "forum" |
| Profiles, groups, activity | Member profiles, groups, activity, privacy settings, account deletion | [BuddyPress](https://wordpress.org/plugins/buddypress/) is a WordPress community project; compare it with others for the person's needs | "community", "member profiles" |
| Paid membership | Levels, recurring payments, renewal reminders, cancellation by the member, export | Fees, payment gateways | "membership subscriptions" |
| Members-only content | Restrict pages by role or level, login, works with page caching | Membership levels, which features are paid | "restrict content", "members only" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Notification emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |

## Common mistakes

- Opening registration with no spam protection. Bots arrive within hours.
- No code of conduct or moderators, so the first conflict has no rules to point to.
- Page caching that shows one member's logged-in view to others. Exclude logged-in users.
- Launching empty. Seed the forums with real topics and invite founding members first.
- No way to cancel a paid membership or delete an account.

## Launch checklist

- [ ] Sign up, confirm email, post, reply and get notified, all tested as a new member
- [ ] Spam protection on registration and posting
- [ ] Code of conduct published; moderators named and trained
- [ ] Paid sign-up, renewal and cancellation tested (test mode), if paid
- [ ] Logged-in pages excluded from page caching

## Starter Blueprint

[blueprints/membership-community.json](blueprints/membership-community.json): installs bbPress, turns on registration as Subscribers, creates Introductions and Questions and advice forums with a welcome topic, and adds Home (front page), Join, Community forums (forum index), Code of conduct and About pages. Forums are also at `/forums/`.

## Variants

### Club or association

Sports clubs, hobby groups, alumni and professional associations. Same profile, with these changes. Membership is usually yearly with a renewal reminder, so use a paid membership plugin with recurring payments and renewal reminders. Add an Events calendar ([events.md](events.md)), a News page for announcements, Committee and governance pages (constitution, minutes, AGM), and a members-only area for documents. Forums are optional: many clubs only need events, news and a newsletter.
