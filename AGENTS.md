# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static showcase site ("site vitrine") for **Slice**, a real pizzeria in Avignon (three city-centre shops, 40 cm pizzas, takeaway, no dine-in; Carnot and République also deliver through Uber Eats). Built with Astro 7 (output: `static`), plain scoped CSS, no UI framework, no Tailwind. All user-facing content is in **French** (`<html lang="fr">`) — keep new copy in French. The menu and prices are real (from the client's 2026 print menus in `design-source/`); shop addresses, the Carnot and République phones, the email, socials and legal details are real; Henri Fabre's phone and hours are placeholders (the shop is temporarily closed); Carnot and République have their own winter hours. See `PRODUCT.md` for product truth and `DESIGN.md` for the visual system.

## Commands

- `npm run dev` — dev server on `localhost:4321`
- `npm run build` — builds to `dist/`; this is the only verification step available (no tests, no linter)
- `npm run preview` — serve the built site
- `npx astro check` — type-check `.astro`/TS files (prompts to install `@astrojs/check` + `typescript`, which are not dependencies yet)

Requires Node `>=22.12.0`.

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Architecture

- **Content is data-driven.** All business info and the menu live in `src/data/`, not in the pages:
  - `site.ts` — `shops` (the three city-centre shops: id, name, street, city, phone, `mapsUrl`, hours), `site` (name, tagline, SEO description, email, socials) and the `nav` array (drives both Header and Footer links). Hours are structured per shop: `{ label, days (0 = dimanche), slots: [['11:30','14:30'], …] }`; empty `slots` = closed. `closed: true` marks a shop as temporarily closed (Henri Fabre for now): its card shows « Fermée temporairement » with no hours or call button, it is left out of the cart's call list and of the overall open status, and the footer shows the notice instead of its phone; `openShops` is the filtered list. An optional `uberEats` (the shop's Uber Eats page, tracking parameters stripped) adds an « Uber Eats » ghost button to its card; `deliveryShops` (open shops with a link) feeds `components/DeliveryLinks.astro`: « Livraison Uber Eats : Carnot ↗ République ↗ » centred under the home hero buttons (same size as the buttons, wider than them if needed), and « Ou en livraison sur Uber Eats : … » at the bottom of the cart's call section; the links never wrap apart and the `OrderAction` in the JSON-LD. No official Uber Eats logo is on hand, so the links use the line `scooter` icon; the Uber Eats menu has its own formulas, which the site does not list. `weekOf`, `formatSlot(s)` and `telHref(phone)` are helpers. `components/ShopCard.astro` renders one shop.
  - `about.ts` — « L'histoire de Slice » (home, between the menu and the reviews): founder's first name (handwritten Caveat signature, the only use of that font), paragraphs and portrait slot, rendered by `components/About.astro`; empty fields show « à fournir » placeholders.
  - `reviews.ts` — the Google profiles (Carnot, République; Henri Fabre has none yet) with rating, count and link; the displayed rating is the count-weighted average and the count is floored to the hundred (« +300 »). Plus 6–8 review items, shown in `components/ReviewMarquee.astro`: a right-to-left looping band (duplicated list `aria-hidden`/`inert`), paused on hover/focus or via its pause button, and a manual horizontal scroll under `prefers-reduced-motion`. Only real reviews; an item without `text` renders an « avis à fournir » placeholder (`components/ReviewCard.astro`).
  - `menu.ts` — `MenuSection[]` rendered by `/carte`; the first section (`pizzas`) is also shown on the home page. `extras` (toppings, from the print menu) is not a menu section: it is shown read-only in the burgundy `components/Extras.astro` block inside the pizza frame (home and `/carte`, under `extrasHint`, a « de 2 € à 4 € » link to it) and feeds the pizza configurator (`extraCatalog`). `itemLabel()` gives the out-of-context name used by the cart (« Boisson 33 cl »). `description` is optional. `photo` (optional) names a file in `src/assets/menu/` without extension (`'royale'` → `royale.jpg`); `MenuItem.astro` resolves it with `import.meta.glob` (not imported in `menu.ts`, which `scripts/cart.ts` also loads client-side) and renders a square `astro:assets` `<Picture>` (AVIF/WebP) above the name; a missing file fails the build. Photos are 1200 × 1600 JPGs; the camera originals are kept in `design-source/photos/`. `formatPrice` formats in `fr-FR` EUR, `splitPrice` splits units/cents for the print-menu price style. Adding a tag value requires updating the `tags` union type and the tag→CSS class mapping in `components/MenuItem.astro`.
  - `menu.ts` also holds `pizzaOfTheMonth` (`month` + optional `item: MenuItem`), rendered by `components/PizzaOfTheMonth.astro` on the home page (between the devanture and the menu) and at the top of `/carte`; it is a burgundy field with the text left and the photos right, and the month replaces the name on the price line (the cart keeps the real name); an optional `detail` (`photo` + `alt`) adds a second, overlapping photo, on the home page only (`showDetail`); its photos (`item.photo`, `detail.photo`) live in `src/assets/menu/pizza-du-mois/`, not `src/assets/menu/`; while `item` is empty the block is not rendered at all (the pages skip its wrapper too). Once filled it is orderable like the other pizzas: `orderablePizzas` adds it to `catalog` and to the cart's configurable pizzas.
  - `media.ts` — the hero media (`heroMedia`, a photo for now, switchable to a video) and the home photo strip (`gallery`). Each slot has a shooting brief; while `src` is empty, `components/Media.astro` renders a visible « à fournir » placeholder with that brief. To publish, put files in `public/medias/` and fill `src` (plus `poster`/`webm` for the video, which autoplays muted unless reduced motion or Save-Data, with a pause button).
- **One layout.** Every page wraps `layouts/Layout.astro`, which imports `styles/global.css`, sets `<title>` as `"{title} · Slice"` (or the tagline when no title), meta description/OG tags, self-hosts League Spartan + Jost via `@fontsource-variable`, and renders Header/Footer. It also sets the canonical URL, `og:url`/`og:image` (`site.ogImage`, 1200 × 630 in `public/`, provisional) and a `head` slot; absolute URLs come from `site` in `astro.config.mjs` (domain still a placeholder).
- **Styling.** Design tokens (colors sampled from the print menus, fonts, radius, container width, shadow, the `--checker` damier) are CSS custom properties on `:root` in `global.css`, along with shared utility classes (`.container`, `.section`, `.btn`, `.btn--ghost`, `.link-arrow`, `.visually-hidden`). Component/page styles are Astro-scoped `<style>` blocks that use those variables. `components/Frame.astro` is the checkerboard frame (an optional `slot="title"` heading sits in its top opening); `components/Logo.astro` renders `public/logo.png` (ink, or tinted via CSS mask); `components/Icon.astro` holds the SVG icons.
- **Legal and SEO**: `/mentions-legales` renders `src/data/legal.ts` (publisher, SIRET, RCS, host Hostinger…; an empty field shows « À compléter : … ») plus the privacy section (`#confidentialite`: no data collected, no cookies, the cart lives in `localStorage`); the footer links to both. `@astrojs/sitemap` builds `sitemap-index.xml`, `pages/robots.txt.ts` points to it. `components/StructuredData.astro` (home, via the layout's `head` slot) outputs schema.org `Restaurant` JSON-LD per open shop from `site.ts`. `menuNote` in `menu.ts` (« Prix TTC… allergènes… ») is shown under the menu on home and `/carte`.
- **JS is minimal**: the mobile menu toggle in `components/Header.astro`, and `scripts/hours.ts` (imported by `OpenStatus.astro` and `Hours.astro`), which computes open/closed status in Europe/Paris time: per shop for `[data-open-status][data-shop]`, across all shops when `data-shop` is absent, and marks today's `[data-days]` rows. Active nav link is marked via `aria-current` computed from `Astro.url.pathname`.
- **Order list (« Ma commande »)**: `scripts/cart.ts` + `components/Cart.astro` (included in the layout on every page). Desserts and drinks get a + / − stepper (`.qty[data-cart-item]`, ids from `itemId()` / `catalog` in `menu.ts`). Pizzas (`MenuItem` with `configurable`) get a « + » that opens the configurator dialog in `Cart.astro` (quantity, extras with their own steppers, sticky recap, « Ajouter à ma commande »). A cart line's key encodes its composition, `pizzas-royale+extras-burrata+extras-chevre`, so the same pizza with different extras makes separate lines; the list is kept in `localStorage` (`slice-commande`) and shown in a `<dialog>` (side panel on desktop, bottom sheet on mobile) with the total and a call button per shop. Nothing is sent anywhere: the visitor phones a shop with the list on screen.
- Phone links use `telHref(shop.phone)` from `site.ts`. The header « Appeler » button and menu-page CTAs link to `/contact#boutiques`, since there is one phone per shop.
- `design-source/` holds the client's original files (logo `.ai`, print menu PDFs). It is not served; keep it out of `public/`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
