# Draft issues

Open these on GitHub after publishing the repo (copy title and text). Labels in brackets.

---

### 1. Native review: Turkish translations `[translation] [good first issue] [help wanted]`

The Turkish labels and descriptions in `packages/eu-food-allergens/src/allergens.ts` and `additives.ts` are drafts. A native speaker should check that they are correct and natural for a restaurant menu. Please also check the UI texts in `apps/menu/src/i18n.ts`.

### 2. Native review: Arabic translations `[translation] [good first issue] [help wanted]`

Same as above for Arabic. Please also check the right-to-left layout of the demo menu (`?lang=ar`).

### 3. Review Italian and Greek against the official EU texts `[translation] [good first issue]`

Regulation (EU) No 1169/2011 exists in Italian and Greek on EUR-Lex. Compare the Annex II wording with our descriptions and correct differences.

### 4. Add French, Spanish and Polish `[translation] [good first issue]`

Add `fr`, `es`, `pl` to the `Lang` type and translate all texts. Official Annex II texts are available on EUR-Lex.

### 5. Allergen icons `[enhancement] [design]`

Design 14 simple, recognisable SVG icons (MIT-licensed, own work), plus an accessible text alternative for each.

### 6. Angular component `[enhancement]`

A small standalone Angular component that shows allergen badges for a dish, using this library.

### 7. Print view `[enhancement] [menu]`

A print stylesheet for the demo menu: A4 menu and a small table card with the QR code.

### 8. Further German labels `[data] [research]`

Labels with other legal bases are not covered yet, e.g. "koffeinhaltig", "chininhaltig" and the warning for azo dyes (E 102, E 104, E 110, E 122, E 124, E 129). Research the exact legal basis and wording, then add them in a separate data set.
