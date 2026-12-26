---
title: Appointment-based business profile
description: "What a business that runs on bookings needs (therapists, salons, coaches, clinics, studios): services and prices, online booking, reminders, policies and payments, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, appointments, booking, scheduling, calendar, salon, clinic, coach, deposits]
verified_against: "7.2"
updated: 2026-12-04
---

# Appointment-based business

For businesses whose calendar is the product: massage and physiotherapy, hair and beauty, coaching, tutoring, consultants, photographers, clinics. The site's job is to **turn a visitor into a confirmed booking** with as few taps as possible, and to cut no-shows.

## Ask the person first

1. What services do you offer, how long is each, and what does each cost?
2. Who takes appointments: just you, or several staff with their own calendars?
3. Which calendar do you already use (Google, Outlook, Apple)? Bookings should sync to it.
4. Do people pay online when booking, pay a deposit, or pay in person?
5. What is your cancellation policy?
6. Do you already use a booking service you're happy with? If so, link to it or embed it instead of adding a plugin.

Health and therapy businesses may have rules about storing client information. Keep booking forms to the minimum needed, and don't collect medical details in a plain form.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | What you offer, prices, a big Book button | Yes |
| Services and prices | Each service, length, price, who it suits | Yes |
| Book | The booking form or calendar | Yes |
| Our team | Photo, bio and qualifications for each person | If more than one |
| Policies | Cancellations, late arrivals, payment | Yes |
| FAQ | What to bring, parking, accessibility | Often |
| Contact | Address, map, phone, hours | Yes |

## Features

- **Must have:** online booking with real availability, confirmation and reminder emails, calendar sync, a clear cancellation policy, time zone handling for remote sessions, mobile-first booking.
- **Often wanted:** deposits or full payment at booking, staff selection, buffer time between appointments, packages and gift cards, video call links for online sessions, SMS reminders.

## Content model

The booking plugin stores appointment types, staff and bookings in its own tables. Pages describe the services. Keep service names and prices the same on the Services page and in the booking plugin (one source of truth if the plugin can display them).

## Design

Block theme with the Book button in the header and at the end of every service description. Show price and length next to each service. Keep the booking flow on your own domain so people trust it.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Booking | Service lengths and prices, real availability, time zones, buffer times, confirmation email, reschedule and cancel, export of bookings | Two-way calendar sync, reminders, staff calendars, payments: free or paid? | "appointment booking", "service scheduling calendar" |
| Paying or deposits (if needed) | The person's country and currency, refunds, hosted or tokenized card fields | Built into the booking plugin, or separate | "appointment payments" plus their gateway |
| Email that arrives | Works with the person's mail service, test send, log | Where messages and logs are stored | "smtp email delivery" |
| Local search listing (if core isn't enough) | Business type, address and hours markup | Duplicate markup with the theme | "local business schema" |

Calendar sync, reminders and extra staff are often paid features. Confirm each must-have in the free version before promising it.

## Common mistakes

- Availability in the plugin that doesn't match the real calendar, causing double bookings. Turn on two-way calendar sync.
- Wrong time zone in Settings → General, so every booking is off by hours.
- Reminder emails not arriving. Test with SMTP.
- Long booking forms. Ask for name, email, phone and the service. Nothing more unless it's needed.
- Prices on the website that differ from the booking form.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Time zone set; availability matches the real calendar
- [ ] Book, reschedule and cancel tested as a customer, on a phone
- [ ] Confirmation and reminder emails received
- [ ] Cancellation policy shown before booking is confirmed
- [ ] Payment or deposit tested in test mode, if used

## Starter Blueprint

[blueprints/appointments.json](blueprints/appointments.json): no plugins. Creates Home (front page) with a Book button and prices, and Services and prices, Book, Our team, Policies, FAQ and Contact pages. Book shows sample phone and email details until a booking plugin is added. In the Blueprint, each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.

## Variants

### Tutor or coach

Same profile, with these changes. Offer an intro call or trial lesson as the first bookable appointment, and sell packages of sessions rather than single ones. Add video call links to online sessions automatically (most booking plugins connect to video services). Show qualifications, safeguarding checks (for tutors of children) and outcomes or testimonials. If you teach a course rather than live sessions, use [online-courses.md](online-courses.md).
