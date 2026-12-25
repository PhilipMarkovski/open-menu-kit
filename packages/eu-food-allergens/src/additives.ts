import type { Additive } from './types';

/**
 * Additive labels required in Germany for non-prepacked food
 * (restaurants, take-away, canteens) by § 5 (1) LMZDV
 * (Lebensmittelzusatzstoff-Durchführungsverordnung).
 * Source: https://www.gesetze-im-internet.de/lmzdv/__5.html
 *
 * The German labels are the legal wording. All other languages are
 * informational translations and still need native review.
 * Read § 5 (3) LMZDV for the cases where numbers 1–8 may be left out.
 *
 * Not covered here (other legal bases): e.g. "koffeinhaltig", "chininhaltig",
 * the warning for azo dyes, genetically modified ingredients.
 */
export const additives: readonly Additive[] = [
  {
    id: 'colour',
    lmzdvNumber: '1',
    code: 1,
    appliesTo: 'Food containing colours.',
    label: {
      de: 'mit Farbstoff',
      en: 'with colouring',
      tr: 'renklendirici içerir',
      ar: 'يحتوي على ملوّن',
      it: 'con colorante',
      el: 'με χρωστική',
    },
  },
  {
    id: 'preservative',
    lmzdvNumber: '2',
    code: 2,
    appliesTo: 'Food containing additives used as preservatives. The legal alternative wording in German is "konserviert".',
    label: {
      de: 'mit Konservierungsstoff',
      en: 'with preservative',
      tr: 'koruyucu içerir',
      ar: 'يحتوي على مادة حافظة',
      it: 'con conservante',
      el: 'με συντηρητικό',
    },
  },
  {
    id: 'antioxidant',
    lmzdvNumber: '3',
    code: 3,
    appliesTo: 'Food containing additives used as antioxidants.',
    label: {
      de: 'mit Antioxidationsmittel',
      en: 'with antioxidant',
      tr: 'antioksidan içerir',
      ar: 'يحتوي على مضاد أكسدة',
      it: 'con antiossidante',
      el: 'με αντιοξειδωτικό',
    },
  },
  {
    id: 'nitrite-curing-salt',
    lmzdvNumber: '4a',
    code: 4,
    appliesTo: 'Optional replacement for numbers 2 and 3 when the food contains nitrite curing salt.',
    label: {
      de: 'mit Nitritpökelsalz',
      en: 'with nitrite curing salt',
      tr: 'nitritli kür tuzu içerir',
      ar: 'يحتوي على ملح معالجة بالنتريت',
      it: 'con sale nitritato',
      el: 'με άλας νιτρωδών',
    },
  },
  {
    id: 'nitrate',
    lmzdvNumber: '4b',
    code: 5,
    appliesTo: 'Optional replacement for numbers 2 and 3 when the food contains sodium or potassium nitrate.',
    label: {
      de: 'mit Nitrat',
      en: 'with nitrate',
      tr: 'nitrat içerir',
      ar: 'يحتوي على النترات',
      it: 'con nitrato',
      el: 'με νιτρικά',
    },
  },
  {
    id: 'nitrite-curing-salt-and-nitrate',
    lmzdvNumber: '4c',
    code: 6,
    appliesTo: 'Optional replacement for numbers 2 and 3 when the food contains nitrite curing salt and nitrate.',
    label: {
      de: 'mit Nitritpökelsalz und Nitrat',
      en: 'with nitrite curing salt and nitrate',
      tr: 'nitritli kür tuzu ve nitrat içerir',
      ar: 'يحتوي على ملح معالجة بالنتريت والنترات',
      it: 'con sale nitritato e nitrato',
      el: 'με άλας νιτρωδών και νιτρικά',
    },
  },
  {
    id: 'flavour-enhancer',
    lmzdvNumber: '5',
    code: 7,
    appliesTo: 'Food containing additives used as flavour enhancers.',
    label: {
      de: 'mit Geschmacksverstärker',
      en: 'with flavour enhancer',
      tr: 'lezzet artırıcı içerir',
      ar: 'يحتوي على مُحسِّن نكهة',
      it: 'con esaltatore di sapidità',
      el: 'με ενισχυτικό γεύσης',
    },
  },
  {
    id: 'blackened',
    lmzdvNumber: '6',
    code: 8,
    appliesTo: 'Olives containing ferrous gluconate (E 579) or ferrous lactate (E 585).',
    eNumbers: ['E 579', 'E 585'],
    label: {
      de: 'geschwärzt',
      en: 'blackened',
      tr: 'karartılmış',
      ar: 'مُسوَّدة',
      it: 'annerito',
      el: 'μαυρισμένο',
    },
  },
  {
    id: 'waxed',
    lmzdvNumber: '7',
    code: 9,
    appliesTo: 'Fresh fruit and vegetables surface-treated with E 445, E 471, E 473, E 474, E 901 to E 905 or E 914.',
    eNumbers: ['E 445', 'E 471', 'E 473', 'E 474', 'E 901', 'E 902', 'E 903', 'E 904', 'E 905', 'E 914'],
    label: {
      de: 'gewachst',
      en: 'waxed',
      tr: 'mumlanmış',
      ar: 'مُشمَّعة سطحيًا',
      it: 'cerato',
      el: 'κερωμένο',
    },
  },
  {
    id: 'phosphate',
    lmzdvNumber: '8',
    code: 10,
    appliesTo: 'Meat products containing E 338 to E 341, E 343 or E 450 to E 452.',
    eNumbers: ['E 338', 'E 339', 'E 340', 'E 341', 'E 343', 'E 450', 'E 451', 'E 452'],
    label: {
      de: 'mit Phosphat',
      en: 'with phosphate',
      tr: 'fosfat içerir',
      ar: 'يحتوي على فوسفات',
      it: 'con fosfato',
      el: 'με φωσφορικά',
    },
  },
  {
    id: 'sweeteners',
    lmzdvNumber: '9',
    code: 11,
    appliesTo: 'Food containing sweeteners, except table-top sweeteners.',
    label: {
      de: 'mit Süßungsmittel(n)',
      en: 'with sweetener(s)',
      tr: 'tatlandırıcı içerir',
      ar: 'يحتوي على مُحلّيات',
      it: 'con edulcorante/i',
      el: 'με γλυκαντική(-ές) ουσία(-ες)',
    },
  },
  {
    id: 'table-top-sweetener',
    lmzdvNumber: '10',
    code: 12,
    appliesTo: 'Table-top sweeteners. Replace {sweeteners} with the names of the sweeteners used.',
    label: {
      de: 'auf der Grundlage von {sweeteners}',
      en: 'based on {sweeteners}',
      tr: '{sweeteners} bazlı',
      ar: 'مُحضَّر من {sweeteners}',
      it: 'a base di {sweeteners}',
      el: 'με βάση {sweeteners}',
    },
  },
  {
    id: 'phenylalanine',
    lmzdvNumber: '11',
    code: 13,
    appliesTo: 'Food containing aspartame (E 951) or aspartame-acesulfame salt (E 962).',
    eNumbers: ['E 951', 'E 962'],
    label: {
      de: 'enthält eine Phenylalaninquelle',
      en: 'contains a source of phenylalanine',
      tr: 'fenilalanin kaynağı içerir',
      ar: 'يحتوي على مصدر للفينيل ألانين',
      it: 'contiene una fonte di fenilalanina',
      el: 'περιέχει πηγή φαινυλαλανίνης',
    },
  },
  {
    id: 'polyols',
    lmzdvNumber: '12',
    code: 14,
    appliesTo: 'Food with more than 10 % added polyols E 420, E 421, E 953 or E 965 to E 968.',
    eNumbers: ['E 420', 'E 421', 'E 953', 'E 965', 'E 966', 'E 967', 'E 968'],
    label: {
      de: 'kann bei übermäßigem Verzehr abführend wirken',
      en: 'excessive consumption may produce laxative effects',
      tr: 'aşırı tüketimi müshil etkisi yapabilir',
      ar: 'قد يكون له تأثير مُليّن عند الإفراط في تناوله',
      it: 'un consumo eccessivo può avere effetti lassativi',
      el: 'η υπερβολική κατανάλωση μπορεί να έχει καθαρτικά αποτελέσματα',
    },
  },
];
