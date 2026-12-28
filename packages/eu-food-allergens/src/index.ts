import { additives } from './additives';
import { allergens } from './allergens';
import type {
  Additive,
  AdditiveId,
  Allergen,
  AllergenId,
  Lang,
  TranslationStatus,
} from './types';

export { additives, allergens };
export type {
  Additive,
  AdditiveId,
  Allergen,
  AllergenId,
  Lang,
  TranslationStatus,
  Translations,
} from './types';

/** All supported languages. */
export const LANGUAGES: readonly Lang[] = ['de', 'en', 'tr', 'ar', 'it', 'el', 'es'];

/** Languages written right-to-left. */
export const RTL_LANGUAGES: readonly Lang[] = ['ar'];

/** Review state per language. Help wanted: native speakers for every `needs-review` language. */
export const translationStatus: Readonly<Record<Lang, TranslationStatus>> = {
  de: 'source',
  en: 'source',
  tr: 'needs-review',
  ar: 'needs-review',
  it: 'needs-review',
  el: 'needs-review',
  es: 'needs-review',
};

/** "Contains" prefix for allergen lines. */
export const containsPrefix: Readonly<Record<Lang, string>> = {
  de: 'Enthält',
  en: 'Contains',
  tr: 'İçerir',
  ar: 'يحتوي على',
  it: 'Contiene',
  el: 'Περιέχει',
  es: 'Contiene',
};

const allergenById = new Map<AllergenId, Allergen>(allergens.map((a) => [a.id, a]));
const additiveById = new Map<AdditiveId, Additive>(additives.map((a) => [a.id, a]));

/** True if `value` is a supported language code. */
export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}

/** True if the language is written right-to-left. */
export function isRtl(lang: Lang): boolean {
  return RTL_LANGUAGES.includes(lang);
}

/** True if `value` is one of the 14 allergen ids. */
export function isAllergenId(value: unknown): value is AllergenId {
  return typeof value === 'string' && allergenById.has(value as AllergenId);
}

/** True if `value` is one of the additive ids. */
export function isAdditiveId(value: unknown): value is AdditiveId {
  return typeof value === 'string' && additiveById.has(value as AdditiveId);
}

/** Returns the allergen or throws a TypeError for an unknown id. */
export function getAllergen(id: AllergenId): Allergen {
  const allergen = allergenById.get(id);
  if (!allergen) throw new TypeError(`Unknown allergen id: "${String(id)}"`);
  return allergen;
}

/** Returns the additive or throws a TypeError for an unknown id. */
export function getAdditive(id: AdditiveId): Additive {
  const additive = additiveById.get(id);
  if (!additive) throw new TypeError(`Unknown additive id: "${String(id)}"`);
  return additive;
}

/** Short allergen name in the given language. */
export function allergenLabel(id: AllergenId, lang: Lang = 'de'): string {
  return getAllergen(id).label[lang];
}

/**
 * Additive wording in the given language.
 * For `table-top-sweetener`, pass the sweeteners used: `{ sweeteners: 'Sucralose' }`.
 */
export function additiveLabel(
  id: AdditiveId,
  lang: Lang = 'de',
  vars: { sweeteners?: string } = {},
): string {
  const text = getAdditive(id).label[lang];
  if (!text.includes('{sweeteners}')) return text;
  if (!vars.sweeteners) {
    throw new TypeError(`Additive "${id}" needs the names of the sweeteners used (vars.sweeteners).`);
  }
  return text.replace('{sweeteners}', vars.sweeteners);
}

/** Removes duplicates and sorts allergen ids into Annex II order. */
export function sortAllergens(ids: Iterable<AllergenId>): AllergenId[] {
  const unique = [...new Set(ids)];
  return unique.map(getAllergen).sort((a, b) => a.annexNumber - b.annexNumber).map((a) => a.id);
}

/**
 * One readable line for a dish, e.g. `"Enthält: Eier, Milch (inkl. Laktose)"`.
 * Returns an empty string if the list is empty.
 */
export function formatAllergens(ids: Iterable<AllergenId>, lang: Lang = 'de'): string {
  const sorted = sortAllergens(ids);
  if (sorted.length === 0) return '';
  return `${containsPrefix[lang]}: ${sorted.map((id) => allergenLabel(id, lang)).join(', ')}`;
}

/** Letter codes for a dish, e.g. `"A, C, G"`. */
export function allergenCodes(ids: Iterable<AllergenId>): string {
  return sortAllergens(ids).map((id) => getAllergen(id).code).join(', ');
}

/** A legend entry: code plus label. */
export interface LegendEntry {
  code: string;
  label: string;
}

/**
 * Legend for the foot of a menu. Pass the ids used on the menu
 * to list only those, or nothing to list all 14 allergens.
 */
export function allergenLegend(lang: Lang = 'de', ids?: Iterable<AllergenId>): LegendEntry[] {
  const list = ids ? sortAllergens(ids).map(getAllergen) : [...allergens];
  return list.map((a) => ({ code: a.code, label: a.label[lang] }));
}

/** Legend of additive footnotes. Pass the ids used on the menu, or nothing for all. */
export function additiveLegend(lang: Lang = 'de', ids?: Iterable<AdditiveId>): LegendEntry[] {
  const list = ids ? [...new Set(ids)].map(getAdditive).sort((a, b) => a.code - b.code) : [...additives];
  return list
    .filter((a) => !a.label[lang].includes('{sweeteners}'))
    .map((a) => ({ code: String(a.code), label: a.label[lang] }));
}

/**
 * Filters items that are free of all given allergens.
 * Works with any item shape that has an `allergens` array.
 */
export function withoutAllergens<T extends { allergens?: readonly AllergenId[] }>(
  items: readonly T[],
  exclude: Iterable<AllergenId>,
): T[] {
  const excluded = new Set(exclude);
  if (excluded.size === 0) return [...items];
  return items.filter((item) => !(item.allergens ?? []).some((id) => excluded.has(id)));
}
