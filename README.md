# Khalid Auto

Website for Khalid Auto: vente, achat, reprise et dépôt de vente de voitures d'occasion.

Plain HTML, CSS and JavaScript. The page is written once, in French, in `src/index.html`; a small Node script builds the pages that are served from it.

## After every change: build

```
node tools/build.mjs
```

No packages to install (Node 18 or later). Run it after any change to `src/index.html` or to `script.js` (stock, words, settings), and commit what it writes. If you skip it, the live site does not change.

It writes, all with the same look:

- `index.html`: the home page in Arabic, at the root (new visitors still land in Arabic; a language chosen with the buttons is remembered as before)
- `fr/index.html`, `en/index.html`: the home page in French and English
- `voitures/<id>/index.html`, and the same under `fr/` and `en/`: one page per car, which is the home page with that car's viewer open, under its own address, title, description and photo
- `confidentialite/` and `conditions/`, and the same under `fr/` and `en/`: the privacy policy and the terms, linked from the footer. Their words are in `src/legal.mjs` (change `UPDATED` there when their meaning changes); phone numbers, address and hours come from `CFG`
- `sitemap.xml` and `robots.txt`

Each page gets, for search engines: its title and description, a canonical link, links to the same page in the other languages (hreflang), share previews (Open Graph), structured data (the dealership with its phones and hours, the FAQ, the stock, each car with its price), and its text, stock grid, phone numbers and hours already written into the HTML. A car sold and removed from `CARS` loses its pages at the next build.

Do not edit the built files: the next build overwrites them.

Switching language with the buttons changes the address bar to that language's address without reloading. A car card links to the car's own page (for search engines, and Ctrl/Cmd-click opens it in a new tab); a plain click still opens the viewer on the page, as before.

## Edit the business details

At the top of `script.js`, the `CFG` block holds the WhatsApp number, the phone numbers, the Instagram handle, and the address, Google Maps link and opening hours. `openingHours` holds the same hours for Google: keep it in step with `hours`. The address and Maps link are left empty for now and stay hidden until filled; once filled, the build also gives them to Google.

## Edit the stock

The stock mirrors the Khalid Auto shop on Avito (avito.ma/fr/boutique/khalid-auto): same cars, prices and photos. The `CARS` list in `script.js` has one line per vehicle: make, model, year, mileage, fuel, gearbox, price and the photo numbers (the first is the cover). Photos live in `assets/cars/` as `<id>-<n>.webp` (full size) and `<id>-<n>-sm.webp` (thumbnail). The `id` is also the car's address: `khalidauto.com/voitures/<id>/`.

## Languages

French is written in `src/index.html`; Arabic and English are in the `T` dictionary in `script.js`. The build writes each language into its own pages.

## Contact layers

The stacked cards in the contact section are a port of the Aurea Premium Cars layers (same CSS rules and GSAP code), recoloured for Khalid Auto. Keep `scroll-behavior` off in CSS: smooth scrolling there makes the layers measure the wrong place when the page re-measures.
