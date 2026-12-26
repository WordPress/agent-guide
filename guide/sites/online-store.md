---
title: Online store profile
description: "What an online store needs: products, cart, checkout, payments, shipping, tax, policies and order emails, with plugin requirements, questions to ask and a starter Blueprint."
covers: [sites, online-store, ecommerce, products, payments, shipping, tax, checkout]
verified_against: "7.2"
updated: 2026-12-24
---

# Online store

Sells products online and gets them to customers. WordPress core has no cart or checkout, so a store needs a commerce plugin. It runs products, cart, checkout, orders, customer accounts, stock, shipping and tax, and everything else is chosen to fit it. Visitors want to find a product, trust the shop, and check out quickly on a phone.

## Ask the person first

1. What are you selling: physical products, digital downloads, services, or subscriptions?
2. How many products, and do they have options like size or color?
3. Which countries do you sell and ship to? This decides currency, tax and payment gateways.
4. How do you ship: flat rate, free over an amount, by weight, local pickup?
5. Do you already sell somewhere (a marketplace, a POS in a shop) that needs to stay in sync?
6. Who packs orders and answers customer emails?

Payment gateways, sales tax and consumer law differ by country. Confirm the person's country before choosing a gateway or writing policies.

## Pages

| Page | Purpose | Must have? |
|---|---|---|
| Home | What you sell, best sellers, shipping promise, Shop button | Yes |
| Shop | All products, filter by category | Yes (commerce plugin) |
| Product (each) | Photos, price, options, description, stock, reviews | Yes |
| Cart and Checkout | Created by the commerce plugin | Yes |
| My account | Orders, addresses, downloads | Yes (commerce plugin) |
| Shipping and returns | Costs, times, return window | Yes |
| Terms and Privacy policy | Legal basics, linked at checkout | Yes |
| About and Contact | Who's behind the shop, how to reach them | Yes |

## Features

- **Must have:** clear product photos, prices including or excluding tax (clearly), a real payment gateway, order confirmation emails that arrive, shipping rules, policy pages linked from checkout, a fast mobile checkout.
- **Often wanted:** product reviews, discount codes, guest checkout, abandoned-cart emails, gift cards, a newsletter, wishlist, multiple currencies.

## Content model

The commerce plugin owns products, variations, stock, customers and orders. Find out where it stores them before you build on it, and use its API rather than writing to its tables. Don't build your own product type or checkout ([core/data-model.md](../core/data-model.md)).

If the site already runs a commerce plugin, keep it and follow its own developer docs. Changing later means moving products, orders and customer accounts.

## Design

A block theme that the commerce plugin supports. Style its Product, Shop, Cart and Checkout screens in the Site Editor if it offers templates there. Big product images, a short benefit line above the fold, and the shipping promise near the Add to cart button.

## Plugin jobs

Choose each one with [core/ecosystem.md](../core/ecosystem.md). These are needs, not products.
Choose the commerce plugin first: it decides which payment, shipping and tax plugins will work.

| Job | Must have | Compare on | Search for |
|---|---|---|---|
| Commerce | The product types sold, variations, stock, guest checkout, taxes and shipping for their countries, refunds, export of products and orders | Where orders are stored, transaction fees, outside account needed, choice of gateways and extensions, accessible checkout | "online store cart checkout", "ecommerce sell products" |
| Payments | The person's country and currency, refunds, test mode, hosted or tokenized card fields | Fees, payout time, local payment methods | Their gateway's name plus the commerce plugin's |
| Shipping labels (if they ship) | Their carriers and countries | Label cost, rate accuracy | "shipping labels" plus their carrier |
| Order email that arrives | Works with the person's mail service, test send, log | Where messages and logs are stored | "smtp email delivery" |
| Marketing email (if wanted) | Consent, unsubscribe, export | See [newsletter.md](newsletter.md) | "email newsletter" |
| Search listing (if needed) | Product markup not already produced | Duplicate markup | "product schema seo" |

## Common mistakes

- Launching with a test gateway still on, or no gateway at all. Place a real order and refund it.
- Order and password emails landing in spam because the host's mail isn't authenticated. Use SMTP.
- A page cache serving cart, checkout or My account pages. Exclude them (check the caching plugin supports your commerce plugin).
- Missing tax setup, or prices that change at checkout. Decide whether prices include tax.
- Too many plugins on checkout. Every extra one is slower and another thing that can break payments.

## Launch checklist

- [ ] No "Plugin slot" text left on any page
- [ ] Store address, currency, tax and shipping zones set (in the commerce plugin's settings)
- [ ] A real gateway connected and tested in its test mode, then one live order refunded
- [ ] Order emails received by customer and shop owner
- [ ] Shipping, returns, terms and privacy pages linked at checkout
- [ ] Checkout tested on a phone, as a guest and with an account
- [ ] Backups include the database (orders live there)

## Starter Blueprint

[blueprints/online-store.json](blueprints/online-store.json): no plugins. Creates Home (front page), Shop, About, Shipping and returns, Terms, Privacy and Contact pages. Shop is empty until a commerce plugin is chosen. Most commerce plugins create their own Shop, cart and policy pages: keep the plugin's, delete the duplicates, and fix the Shop now link. In the Blueprint, each place a plugin belongs is marked **Plugin slot**. Replace every one, or remove it, before launch.

[blueprints/online-store-example.json](blueprints/online-store-example.json): a working store to learn from, with products, cart, checkout and a placeholder test payment. It uses one commerce plugin because a checkout can't be shown without one. That plugin is **used to test this example, not a recommendation.** Never copy its sample address, currency or test payment to a real site.

## Variants

### Digital products

Ebooks, templates, music, courses as files, software. Same profile, with these changes. Look for a commerce plugin with protected downloads. Some are built only for downloads, which is simpler if nothing ships. Add software licenses to the must-haves if needed. Skip shipping. Set download limits and link expiry, store files outside the public uploads folder if the plugin supports it, and check digital VAT and sales tax rules, which often depend on the buyer's country. For live or structured teaching, use [online-courses.md](online-courses.md) instead.
