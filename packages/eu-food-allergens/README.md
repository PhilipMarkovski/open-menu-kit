# eu-food-allergens

The 14 EU food allergens ([Regulation (EU) No 1169/2011, Annex II](https://eur-lex.europa.eu/eli/reg/2011/1169/oj)) and the German additive labels ([§ 5 (1) LMZDV](https://www.gesetze-im-internet.de/lmzdv/__5.html)) as typed data with helpers – in German, English, Turkish, Arabic (RTL), Italian, Greek and Spanish.

- Zero dependencies, ESM + CommonJS, TypeScript types
- Works in the browser, Node, Angular, React, Vue – anything
- Stable ids (`'milk'`, `'gluten'` …) instead of magic letters

```bash
npm install eu-food-allergens
```

## Usage

```ts
import {
  allergens,
  formatAllergens,
  allergenCodes,
  allergenLegend,
  additiveLabel,
  additiveLegend,
  withoutAllergens,
  isRtl,
} from 'eu-food-allergens';

formatAllergens(['milk', 'eggs'], 'de');   // "Enthält: Eier, Milch (inkl. Laktose)"
formatAllergens(['milk', 'eggs'], 'en');   // "Contains: Eggs, Milk (incl. lactose)"
allergenCodes(['milk', 'gluten', 'eggs']); // "A, C, G"

additiveLabel('colour', 'de');             // "mit Farbstoff"
additiveLabel('table-top-sweetener', 'de', { sweeteners: 'Sucralose' });
                                           // "auf der Grundlage von Sucralose"

// Only dishes without gluten or nuts
const safe = withoutAllergens(dishes, ['gluten', 'nuts']);

// Legend for the foot of a menu, only for codes used
allergenLegend('it', ['milk', 'celery']);
// [{ code: 'G', label: 'Latte (incluso lattosio)' }, { code: 'I', label: 'Sedano' }]

document.dir = isRtl('ar') ? 'rtl' : 'ltr';
```

## API

| Export | Description |
| --- | --- |
| `allergens` | All 14 allergens: `id`, `annexNumber`, `code` (A–N), `label`, `description` |
| `additives` | Additive labels of § 5 (1) LMZDV: `id`, `lmzdvNumber`, `code` (1–14), `label`, `eNumbers`, `appliesTo` |
| `getAllergen(id)` / `getAdditive(id)` | Look up by id; throws `TypeError` for unknown ids |
| `allergenLabel(id, lang)` | Short name |
| `additiveLabel(id, lang, vars?)` | Wording; German is the legal text |
| `formatAllergens(ids, lang)` | `"Enthält: …"` line, sorted, without duplicates |
| `allergenCodes(ids)` | `"A, C, G"` |
| `sortAllergens(ids)` | Annex order, duplicates removed |
| `allergenLegend(lang, ids?)` / `additiveLegend(lang, ids?)` | `{ code, label }[]` for a legend |
| `withoutAllergens(items, exclude)` | Filters any `{ allergens?: AllergenId[] }[]` |
| `isAllergenId`, `isAdditiveId`, `isLang`, `isRtl` | Type guards / helpers |
| `LANGUAGES`, `RTL_LANGUAGES`, `translationStatus`, `containsPrefix` | Constants |

### Allergen ids

`gluten`, `crustaceans`, `eggs`, `fish`, `peanuts`, `soybeans`, `milk`, `nuts`, `celery`, `mustard`, `sesame`, `sulphites`, `lupin`, `molluscs`

## Translation status

| Language | Status |
| --- | --- |
| German (`de`) | Official wording |
| English (`en`) | Official wording |
| Turkish (`tr`) | Draft – needs native review |
| Arabic (`ar`) | Draft – needs native review |
| Italian (`it`) | Draft – needs review against the official Italian text |
| Greek (`el`) | Draft – needs review against the official Greek text |

Descriptions are shortened; the exemptions in Annex II (e.g. wheat-based glucose syrups) are not repeated. The A–N and 1–14 codes are conventions, not legal requirements.

**Not legal advice.** Which allergens and additives a dish contains is the food business's responsibility.

## License

MIT © Philip Markovski
