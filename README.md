# open-menu-kit

Open-source building blocks for small, independent restaurants:

- **[`eu-food-allergens`](packages/eu-food-allergens)** – the 14 EU food allergens and the German additive labels as typed data, in **German, English, Turkish, Arabic, Italian, Greek and Spanish**. Zero dependencies, framework-agnostic.
- **[Digital menu](apps/menu)** ([live demo](https://philipmarkovski.github.io/open-menu-kit/?tisch=5)) – a free, static, multilingual menu with an allergen filter. One JSON file, no backend, hostable for free on GitHub Pages or Cloudflare Pages. Works with a QR code or NFC tag on the table.

<p>
  <img src="docs/screenshot-de.png" alt="Demo menu in German with allergen filter" width="280">
  <img src="docs/screenshot-ar.png" alt="Demo menu in Arabic, right-to-left" width="280">
</p>

## Why

In the EU, every restaurant must tell guests which of 14 allergens a dish contains. In Germany, additives like "mit Farbstoff" must be labelled too. Many small restaurants – especially family-run places whose guests speak many languages – handle this with handwritten footnotes or not at all, and often pay high commissions to platforms just to have a digital menu.

This project started from real work building websites for small restaurants in Hamburg. It makes the boring, legally relevant part reusable and free, so any restaurant – or any local developer helping one – can show a correct, multilingual menu without paying for it. *From local to local.*

## Quick start

### The library

```bash
npm install eu-food-allergens
```

```ts
import { formatAllergens, allergenLegend, additiveLabel } from 'eu-food-allergens';

formatAllergens(['milk', 'gluten'], 'de'); // "Enthält: Glutenhaltiges Getreide, Milch (inkl. Laktose)"
formatAllergens(['sesame'], 'tr');         // "İçerir: Susam"
additiveLabel('phosphate', 'de');           // "mit Phosphat"
allergenLegend('en', ['celery']);           // [{ code: 'I', label: 'Celery' }]
```

See the [library README](packages/eu-food-allergens/README.md) for the full API.

### The menu

```bash
git clone <this repo>
cd open-menu-kit
npm install
npm run dev        # http://localhost:5173
```

Edit [`apps/menu/public/menu.json`](apps/menu/public/menu.json) with your own dishes, then:

```bash
npm run build      # static files in apps/menu/dist
```

Upload `apps/menu/dist` to any static host. Add `?tisch=5` (or `?table=5`) to the link on a table's QR code to show the table number, and `?lang=en` to open a language directly.

Change the colours at the top of [`apps/menu/src/style.css`](apps/menu/src/style.css).

## Data sources

| Data | Source |
| --- | --- |
| 14 allergens | Regulation (EU) No 1169/2011, Annex II – [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2011/1169/oj) |
| Additive labels (Germany) | § 5 (1) LMZDV – [gesetze-im-internet.de](https://www.gesetze-im-internet.de/lmzdv/__5.html) |

German and English follow the official wording. **Turkish, Arabic, Italian and Greek are drafts that need review by native speakers** – this is the most valuable contribution you can make right now. The library exposes the state as `translationStatus`.

The letter codes A–N and number codes 1–14 are common conventions on German menus, not legal requirements.

> **Not legal advice.** This project helps you display information correctly. Which allergens and additives a dish contains is the restaurant's responsibility. The demo menu data is fictional.

## Roadmap

- [ ] Native-speaker review of TR, AR, IT, EL
- [ ] More languages (e.g. FR, PL, UK)
- [ ] Icons for all 14 allergens (own SVGs, MIT)
- [ ] Angular and React components
- [ ] Print view of the menu (A4 / table card)
- [ ] Further German labels with other legal bases (e.g. "koffeinhaltig", "chininhaltig", azo dye warning)

## Contributing

Contributions are welcome – especially translations and corrections. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Deutsch

Offene Bausteine für kleine Restaurants: die 14 EU-Allergene und die Zusatzstoff-Angaben nach LMZDV als Bibliothek in sechs Sprachen, dazu eine kostenlose, mehrsprachige digitale Speisekarte mit Allergenfilter – ohne Server, ohne Provision. Entstanden aus echter Arbeit für kleine Restaurants in Hamburg. Übersetzungen und Korrekturen sind sehr willkommen.

## License

[MIT](LICENSE) © Philip Markovski
