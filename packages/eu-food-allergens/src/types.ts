/** Supported languages (ISO 639-1). */
export type Lang = 'de' | 'en' | 'tr' | 'ar' | 'it' | 'el' | 'es';

/** A text in every supported language. */
export type Translations = Record<Lang, string>;

/**
 * How trustworthy a language's texts are.
 * - `source`: written against the official legal text in that language.
 * - `needs-review`: drafted, not yet checked by a native speaker against the official text.
 */
export type TranslationStatus = 'source' | 'needs-review';

/** Stable identifiers for the 14 allergens of Annex II, Regulation (EU) No 1169/2011. */
export type AllergenId =
  | 'gluten'
  | 'crustaceans'
  | 'eggs'
  | 'fish'
  | 'peanuts'
  | 'soybeans'
  | 'milk'
  | 'nuts'
  | 'celery'
  | 'mustard'
  | 'sesame'
  | 'sulphites'
  | 'lupin'
  | 'molluscs';

export interface Allergen {
  id: AllergenId;
  /** Position in Annex II (1–14). */
  annexNumber: number;
  /**
   * Letter code A–N in Annex order. This is a common convention on German menus,
   * not a legal requirement – a menu must explain whatever codes it uses.
   */
  code: string;
  /** Short name for badges, filters and legends. */
  label: Translations;
  /** Longer description, closer to the legal wording. */
  description: Translations;
}

/** Stable identifiers for the additive labels of § 5 (1) LMZDV (Germany). */
export type AdditiveId =
  | 'colour'
  | 'preservative'
  | 'antioxidant'
  | 'nitrite-curing-salt'
  | 'nitrate'
  | 'nitrite-curing-salt-and-nitrate'
  | 'flavour-enhancer'
  | 'blackened'
  | 'waxed'
  | 'phosphate'
  | 'sweeteners'
  | 'table-top-sweetener'
  | 'phenylalanine'
  | 'polyols';

export interface Additive {
  id: AdditiveId;
  /** Paragraph reference inside § 5 (1) LMZDV, e.g. "1" or "4a". */
  lmzdvNumber: string;
  /** Number for footnotes on a menu (1–14). Convention only, not a legal requirement. */
  code: number;
  /**
   * Wording to show. The German text is the legally required wording.
   * Other languages are informational translations.
   * May contain the placeholder `{sweeteners}` (only `table-top-sweetener`).
   */
  label: Translations;
  /** E numbers named in the regulation, if the label is tied to specific ones. */
  eNumbers?: readonly string[];
  /** When the label applies, in English. */
  appliesTo: string;
}
