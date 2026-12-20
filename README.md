# Zillia: skincare shop with a CRM

A demo online store for a fictional skincare brand from Lviv, plus the order desk the shop's manager works in.

**Live:** https://andriiafanasiev.github.io/zillia-skincare/
**CRM:** https://andriiafanasiev.github.io/zillia-skincare/admin.html

## What's inside

**Packaging**
- One photographed line of matte black bottles with copper caps, cut out along traced outlines, with our own printed label wrapped around each body in HTML and CSS (`src/pack.js`)

**Storefront**
- Home page with the whole line standing in front of the wordmark, a chart that shows each active ingredient to scale, and a morning/evening routine you can add to the bag in one tap
- Catalogue with category and skin-concern filters and sorting
- Product pages with the active ingredient, stock level, how to use, full INCI list and related products
- Cart drawer with a free-delivery progress bar
- Checkout with Ukrainian phone formatting, inline validation, Nova Poshta branch or courier, card or cash on delivery

**CRM (`admin.html`)**
- Orders as a table or a drag-and-drop board by status: New, Confirmed, Shipped, Delivered, Cancelled
- Live counters: new orders to call, orders to pack, parcels on the way, revenue for 7 days
- Search by name, phone or order number; filter by payment status
- Order panel: status steps, Nova Poshta tracking number (TTN), payment toggle, customer history, manager notes, full status history
- Orders placed in the shop appear in the CRM immediately, even in another tab

Both sides read and write the same `localStorage` through `src/store.js`, so the demo needs no server. Replacing that module with API calls (Supabase, Firebase or a custom backend) is the only change needed to run it for real.

English by default, Ukrainian with the switch in the header.

## Stack

Vite (multi-page), Tailwind CSS v4, vanilla JavaScript modules. Fonts: Sofia Sans and Sofia Sans Extra Condensed. Deployed to GitHub Pages with GitHub Actions.

```bash
npm install
npm run dev
```

## Credits

Zillia is a fictional brand. Packaging mockups are from [Unsplash](https://unsplash.com). Design, storefront, checkout and the CRM are by Andrii Levchenko.
