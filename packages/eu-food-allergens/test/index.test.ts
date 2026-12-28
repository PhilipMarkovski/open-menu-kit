import { describe, expect, it } from 'vitest';
import {
  LANGUAGES,
  additiveLabel,
  additiveLegend,
  additives,
  allergenCodes,
  allergenLabel,
  allergenLegend,
  allergens,
  formatAllergens,
  getAllergen,
  isAllergenId,
  isLang,
  isRtl,
  sortAllergens,
  translationStatus,
  withoutAllergens,
  type AllergenId,
} from '../src/index';

describe('allergen data', () => {
  it('has exactly the 14 allergens of Annex II, numbered 1–14', () => {
    expect(allergens).toHaveLength(14);
    expect(allergens.map((a) => a.annexNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  });

  it('has unique ids and letter codes A–N in Annex order', () => {
    expect(new Set(allergens.map((a) => a.id)).size).toBe(14);
    expect(allergens.map((a) => a.code).join('')).toBe('ABCDEFGHIJKLMN');
  });

  it('has a non-empty label and description in every language', () => {
    for (const a of allergens) {
      for (const lang of LANGUAGES) {
        expect(a.label[lang].trim(), `${a.id} label ${lang}`).not.toBe('');
        expect(a.description[lang].trim(), `${a.id} description ${lang}`).not.toBe('');
      }
    }
  });

  it('uses Arabic script for Arabic texts', () => {
    for (const a of allergens) expect(a.label.ar).toMatch(/[\u0600-\u06FF]/);
  });

  it('uses Greek script for Greek texts', () => {
    for (const a of allergens) expect(a.label.el).toMatch(/[\u0370-\u03FF]/);
  });
});

describe('additive data', () => {
  it('covers § 5 (1) LMZDV numbers 1–12 incl. 4a–4c', () => {
    expect(additives.map((a) => a.lmzdvNumber)).toEqual([
      '1', '2', '3', '4a', '4b', '4c', '5', '6', '7', '8', '9', '10', '11', '12',
    ]);
  });

  it('has unique footnote codes 1–14', () => {
    expect(additives.map((a) => a.code)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  });

  it('keeps the legal German wording', () => {
    expect(additiveLabel('colour')).toBe('mit Farbstoff');
    expect(additiveLabel('phosphate')).toBe('mit Phosphat');
    expect(additiveLabel('phenylalanine')).toBe('enthält eine Phenylalaninquelle');
  });

  it('has a label in every language', () => {
    for (const a of additives) {
      for (const lang of LANGUAGES) expect(a.label[lang].trim()).not.toBe('');
    }
  });

  it('fills in table-top sweeteners and requires them', () => {
    expect(additiveLabel('table-top-sweetener', 'de', { sweeteners: 'Sucralose' })).toBe(
      'auf der Grundlage von Sucralose',
    );
    expect(() => additiveLabel('table-top-sweetener', 'de')).toThrow(TypeError);
  });
});

describe('helpers', () => {
  it('sorts into Annex order and removes duplicates', () => {
    expect(sortAllergens(['milk', 'gluten', 'milk', 'eggs'])).toEqual(['gluten', 'eggs', 'milk']);
  });

  it('formats a readable line per language', () => {
    expect(formatAllergens(['milk', 'eggs'])).toBe('Enthält: Eier, Milch (inkl. Laktose)');
    expect(formatAllergens(['sesame'], 'en')).toBe('Contains: Sesame');
    expect(formatAllergens([])).toBe('');
  });

  it('builds letter codes', () => {
    expect(allergenCodes(['milk', 'gluten', 'eggs'])).toBe('A, C, G');
  });

  it('builds legends', () => {
    expect(allergenLegend('de')).toHaveLength(14);
    expect(allergenLegend('en', ['celery'])).toEqual([{ code: 'I', label: 'Celery' }]);
    expect(additiveLegend('de', ['phosphate', 'colour'])).toEqual([
      { code: '1', label: 'mit Farbstoff' },
      { code: '10', label: 'mit Phosphat' },
    ]);
    // Template entries are left out of generic legends.
    expect(additiveLegend('de').some((e) => e.label.includes('{'))).toBe(false);
  });

  it('filters dishes by excluded allergens', () => {
    const dishes = [
      { name: 'Salad', allergens: [] as AllergenId[] },
      { name: 'Pasta', allergens: ['gluten', 'eggs'] as AllergenId[] },
      { name: 'Soup', allergens: ['celery'] as AllergenId[] },
      { name: 'Water' },
    ];
    expect(withoutAllergens(dishes, ['gluten']).map((d) => d.name)).toEqual(['Salad', 'Soup', 'Water']);
    expect(withoutAllergens(dishes, [])).toHaveLength(4);
  });

  it('validates ids and languages', () => {
    expect(isAllergenId('milk')).toBe(true);
    expect(isAllergenId('chocolate')).toBe(false);
    expect(isLang('ar')).toBe(true);
    expect(isLang('es')).toBe(true);
    expect(isLang('fr')).toBe(false);
    expect(() => getAllergen('chocolate' as AllergenId)).toThrow(TypeError);
  });

  it('knows right-to-left languages', () => {
    expect(isRtl('ar')).toBe(true);
    expect(isRtl('de')).toBe(false);
  });

  it('marks drafts honestly', () => {
    expect(translationStatus.de).toBe('source');
    expect(translationStatus.ar).toBe('needs-review');
    expect(translationStatus.es).toBe('needs-review');
  });

  it('returns labels', () => {
    expect(allergenLabel('lupin', 'it')).toBe('Lupini');
    expect(allergenLabel('lupin', 'es')).toBe('Altramuces');
  });
});
