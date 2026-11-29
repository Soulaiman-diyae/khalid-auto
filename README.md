# Khalid Auto

Website for Khalid Auto: vente, achat, reprise et dépôt de vente de voitures d'occasion.

Plain HTML, CSS and JavaScript, no build step. Open `index.html` or serve the folder.

## Edit the business details

At the top of `script.js`, the `CFG` block holds the WhatsApp number, the phone numbers, the Instagram handle, and the address, Google Maps link and opening hours. The address, Maps link and hours are left empty for now; their rows stay hidden until filled.

## Edit the stock

The stock mirrors the Khalid Auto shop on Avito (avito.ma/fr/boutique/khalid-auto): same cars, prices and photos. The `CARS` list in `script.js` has one line per vehicle: make, model, year, mileage, fuel, gearbox, price and the photo numbers (the first is the cover). Photos live in `assets/cars/` as `<id>-<n>.webp` (full size) and `<id>-<n>-sm.webp` (thumbnail).

## Languages

French is written in `index.html`; Arabic and English are in the `T` dictionary in `script.js`.

## Contact layers

The stacked cards in the contact section are a port of the Aurea Premium Cars layers (same CSS rules and GSAP code), recoloured for Khalid Auto. Keep `scroll-behavior` off in CSS: smooth scrolling there makes the layers measure the wrong place when the page re-measures.
