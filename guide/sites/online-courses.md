---
title: Online courses profile
description: "What an online course site needs: courses, lessons, quizzes, student accounts, progress, selling access and certificates, built on an LMS plugin, with questions to ask and a starter Blueprint."
covers: [sites, online-courses, lms, lessons, quizzes, students, e-learning, education]
verified_against: "7.2"
updated: 2026-12-04
---

# Online courses

Teaches people a skill through structured lessons they take at their own pace, and often sells access. WordPress does this with a **learning management system (LMS) plugin** that adds courses, lessons, quizzes, enrollment, progress tracking and student accounts. Students want to know **what they will be able to do, who's teaching, how long it takes, and what it costs.**

## Ask the person first

1. What will students be able to do at the end? One course or several?
2. Free, one-off payment, subscription, or a mix?
3. Video, text, downloads, quizzes, assignments? Where will the videos be hosted?
4. Do students need certificates, or to finish lessons in order?
5. Do you want a community (discussion, comments, cohorts) or live sessions?
6. How many students do you expect at launch? This affects hosting.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Promise, featured course, instructor, testimonials | Yes |
| Courses | All courses (created by the LMS) | Yes |
| Course (each) | Outcomes, syllabus, length, price, enroll button | Yes |
| Lesson (each) | The content, progress, next lesson | Yes |
| My courses | Student dashboard (created by the LMS) | Yes |
| About the instructor | Experience and credibility | Yes |
| FAQ | Access length, refunds, requirements | Yes |
| Contact | How students get help | Yes |

## Features

- **Must have:** clear course pages with outcomes and syllabus, student accounts, progress tracking, mobile-friendly lessons, accessible video (captions), a working checkout if selling, a refund policy.
- **Often wanted:** quizzes, certificates, drip content (lessons unlock over time), course bundles, memberships, discussion, email reminders for inactive students.

## Content model

The LMS plugin adds course, lesson and quiz post types and stores enrollment and progress. Don't build your own course post type: extend the LMS ([core/data-model.md](../core/data-model.md)). Host long videos on a video service, not the media library.

## Design

Block theme. The course page is a sales page: outcomes first, then syllabus, instructor, testimonials, price and enroll button. Inside lessons, remove distractions: no sidebar, clear "next lesson" button.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Courses and lessons (LMS) | Courses, ordered lessons, quizzes, progress, certificates if needed, export of courses and student records | Which features are paid, how it sells access | "lms", "online course" |
| Selling access | One-off or subscription, refunds, the person's gateway, works with the LMS ([online-store.md](online-store.md)) | Built into the LMS or a separate store, fees | "course payments" |
| Video | Captions, plays on phones, not stored in the media library | A video host or a plugin, cost | "video hosting" |
| Student emails that arrive | Works with the person's mail service, test send, a log | Where messages and logs are stored | "smtp email delivery" |
| Discussion | Questions and answers per course, moderation | [bbPress](https://wordpress.org/plugins/bbpress/) is a WordPress community project, or the LMS's own | "forum" |

Pick one LMS and stay with it: moving courses and student progress between LMS plugins is hard.

## Common mistakes

- Uploading large videos to the media library. Pages get slow and hosting runs out of space.
- No clear outcome on the course page. "Learn photography" sells worse than "Take sharp portraits with any camera in two weeks."
- Page caching on lesson and dashboard pages, so students see someone else's progress. Exclude logged-in users from cache.
- Missing captions and transcripts, which locks out deaf students and hurts search.
- Lessons that are too long. Short lessons get finished.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Enroll as a test student: buy (test mode), take a lesson, complete a quiz, see progress
- [ ] Welcome and receipt emails received
- [ ] Refund policy and access length stated on the course page
- [ ] Videos captioned and playable on a phone
- [ ] Logged-in pages excluded from page caching

## Starter Blueprint

[blueprints/online-courses.json](blueprints/online-courses.json): no plugins. Creates Home (front page), a Courses page with a "Getting started" course and three lessons as ordered child pages, and About the instructor, FAQ and Contact pages. A real course needs an LMS for progress and access. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
