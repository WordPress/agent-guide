---
title: Recipes profile
description: "What a recipe site needs: recipe cards with ingredients, steps, times and nutrition, recipe schema, jump to recipe, search by course and diet, and subscriptions, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, recipes, food-blog, recipe-schema, wp-recipe-maker, cooking, nutrition]
verified_against: "7.2"
updated: 2026-12-04
---

# Recipes

A food blog or recipe collection. Cooks arrive from search, usually on a phone in the kitchen, and want **the ingredients and steps, fast and readable, without losing their place.** Recipe schema is what gets the site into rich search results and AI answers.

## Ask the person first

1. What kind of cooking (weeknight, baking, a cuisine, a diet)?
2. How many recipes to start, and are there existing ones to import?
3. Do you want nutrition information, unit conversion or serving adjustment?
4. Do you earn from ads, affiliate links, sponsored recipes or a cookbook?
5. Photos for every recipe? Step-by-step photos or video?

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | Search, newest and most popular recipes | Yes |
| Recipes | All recipes (the posts page), filter by course and diet | Yes |
| Recipe (each) | Short intro, Jump to recipe, recipe card | Yes |
| Category archives | Course, cuisine and diet | Yes |
| About | Who cooks and tests the recipes | Yes |
| Subscribe | New recipes by email | Often |
| Contact | Reader questions, partnerships | Yes |

## Features

- **Must have:** a recipe card with ingredients, steps, prep and cook time, servings, a "Jump to recipe" link, Recipe schema, print view, readable on a phone with the screen kept awake if the plugin supports it, search.
- **Often wanted:** serving adjustment, metric and US units, nutrition, ratings and comments, collections, pinnable images, an email list.

## Content model

Each recipe is a post with a recipe block. Recipe plugins store recipe data (ingredients, times, nutrition) in a block or their own post type and output Recipe schema. Check that recipes stay readable if the plugin is removed. Use categories for course and tags or a taxonomy for cuisine and diet ([core/data-model.md](../core/data-model.md)).

## Design

Block theme with large photos and a clean recipe card. Keep the introduction short and put Jump to recipe at the top. Ads must not split the ingredient list.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Recipe cards and schema | Ingredients, steps, times, servings, nutrition if wanted, Recipe schema, a print view, jump to recipe | Whether recipes stay readable if the plugin is removed, which features are paid | "recipe card", "recipe schema" |
| Better search | Searches what people look for (custom fields included), ranks by relevance, works with the theme's search | Index size, which features are paid | "search relevance" |
| Newsletter | Double opt-in, one-click unsubscribe, import and export of subscribers | Runs on the site or an outside service, sending cost ([newsletter.md](newsletter.md)) | "email newsletter" |
| Spam on comments and forms | Works with the forms and comments in use, no puzzle that blocks people | Whether visitor data goes to an outside service | "spam protection" |
| Search listing (if core isn't enough) | Titles and descriptions, recipe schema, if the recipe plugin doesn't add it | Duplicate markup with the theme, which features are paid | "seo", "schema" |

## Common mistakes

- Long stories before the recipe, with no Jump to recipe link.
- Recipes written as paragraphs instead of a recipe block, so there's no schema and no print view.
- Huge photos that make pages slow on mobile data.
- So many ads the page jumps while someone is cooking.
- Untested recipes. Readers notice, and they leave reviews.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Every recipe uses a recipe block; schema checked with a structured data testing tool
- [ ] Jump to recipe and print view work
- [ ] A recipe followed on a phone in a real kitchen
- [ ] Images compressed; pages fast on mobile
- [ ] Categories for course and diet set up

## Starter Blueprint

[blueprints/recipes.json](blueprints/recipes.json): no plugins. Creates Breakfast, Dinner, Dessert and Vegetarian categories with three sample recipe posts (ingredients and method as lists), a search-first Home (front page), a Recipes posts page, and About, Subscribe and Contact pages. Each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.
