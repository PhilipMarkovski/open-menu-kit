import type { Lang } from 'eu-food-allergens';

/** Interface texts. Everything except German and English still needs native review. */
export interface UiTexts {
  languageName: string;
  language: string;
  filterTitle: string;
  resetFilter: string;
  noResults: string;
  allergensHeading: string;
  additivesHeading: string;
  table: string;
  categories: string;
  skip: string;
  askStaff: string;
  translationFallback: string;
  vegetarian: string;
  vegan: string;
  spicy: string;
}

export const ui: Record<Lang, UiTexts> = {
  de: {
    languageName: 'Deutsch',
    language: 'Sprache',
    filterTitle: 'Ohne diese Allergene anzeigen',
    resetFilter: 'Filter zurücksetzen',
    noResults: 'Kein Gericht passt zu deinem Filter.',
    allergensHeading: 'Allergene',
    additivesHeading: 'Zusatzstoffe',
    table: 'Tisch',
    categories: 'Kategorien',
    skip: 'Zur Speisekarte springen',
    askStaff: 'Bei Allergien und Unverträglichkeiten frag bitte unser Team.',
    translationFallback: 'Einige Gerichte sind noch nicht übersetzt.',
    vegetarian: 'vegetarisch',
    vegan: 'vegan',
    spicy: 'scharf',
  },
  en: {
    languageName: 'English',
    language: 'Language',
    filterTitle: 'Hide dishes containing',
    resetFilter: 'Reset filter',
    noResults: 'No dish matches your filter.',
    allergensHeading: 'Allergens',
    additivesHeading: 'Additives',
    table: 'Table',
    categories: 'Categories',
    skip: 'Skip to menu',
    askStaff: 'If you have allergies or intolerances, please ask our team.',
    translationFallback: 'Some dishes are not translated yet.',
    vegetarian: 'vegetarian',
    vegan: 'vegan',
    spicy: 'spicy',
  },
  tr: {
    languageName: 'Türkçe',
    language: 'Dil',
    filterTitle: 'Şu alerjenleri içeren yemekleri gizle',
    resetFilter: 'Filtreyi sıfırla',
    noResults: 'Filtrenize uyan yemek yok.',
    allergensHeading: 'Alerjenler',
    additivesHeading: 'Katkı maddeleri',
    table: 'Masa',
    categories: 'Kategoriler',
    skip: 'Menüye geç',
    askStaff: 'Alerjiniz veya intoleransınız varsa lütfen ekibimize sorun.',
    translationFallback: 'Bazı yemekler henüz çevrilmedi.',
    vegetarian: 'vejetaryen',
    vegan: 'vegan',
    spicy: 'acılı',
  },
  ar: {
    languageName: 'العربية',
    language: 'اللغة',
    filterTitle: 'إخفاء الأطباق المحتوية على',
    resetFilter: 'إلغاء الفلتر',
    noResults: 'لا يوجد طبق يطابق الفلتر.',
    allergensHeading: 'مسببات الحساسية',
    additivesHeading: 'المواد المضافة',
    table: 'الطاولة',
    categories: 'الأقسام',
    skip: 'الانتقال إلى القائمة',
    askStaff: 'إذا كانت لديك حساسية أو عدم تحمّل لبعض الأطعمة، فاسأل فريقنا من فضلك.',
    translationFallback: 'لم تُترجم بعض الأطباق بعد.',
    vegetarian: 'نباتي',
    vegan: 'نباتي صرف',
    spicy: 'حار',
  },
  it: {
    languageName: 'Italiano',
    language: 'Lingua',
    filterTitle: 'Nascondi piatti che contengono',
    resetFilter: 'Azzera filtro',
    noResults: 'Nessun piatto corrisponde al filtro.',
    allergensHeading: 'Allergeni',
    additivesHeading: 'Additivi',
    table: 'Tavolo',
    categories: 'Categorie',
    skip: 'Vai al menù',
    askStaff: 'In caso di allergie o intolleranze, chiedi al nostro staff.',
    translationFallback: 'Alcuni piatti non sono ancora tradotti.',
    vegetarian: 'vegetariano',
    vegan: 'vegano',
    spicy: 'piccante',
  },
  el: {
    languageName: 'Ελληνικά',
    language: 'Γλώσσα',
    filterTitle: 'Απόκρυψη πιάτων που περιέχουν',
    resetFilter: 'Επαναφορά φίλτρου',
    noResults: 'Κανένα πιάτο δεν ταιριάζει με το φίλτρο.',
    allergensHeading: 'Αλλεργιογόνα',
    additivesHeading: 'Πρόσθετα',
    table: 'Τραπέζι',
    categories: 'Κατηγορίες',
    skip: 'Μετάβαση στο μενού',
    askStaff: 'Αν έχετε αλλεργίες ή δυσανεξίες, ρωτήστε την ομάδα μας.',
    translationFallback: 'Ορισμένα πιάτα δεν έχουν μεταφραστεί ακόμη.',
    vegetarian: 'χορτοφαγικό',
    vegan: 'vegan',
    spicy: 'πικάντικο',
  },
  es: {
    languageName: 'Español',
    language: 'Idioma',
    filterTitle: 'Ocultar platos que contengan',
    resetFilter: 'Restablecer filtro',
    noResults: 'Ningún plato coincide con tu filtro.',
    allergensHeading: 'Alérgenos',
    additivesHeading: 'Aditivos',
    table: 'Mesa',
    categories: 'Categorías',
    skip: 'Saltar a la carta',
    askStaff: 'Si tienes alergias o intolerancias, pregunta a nuestro equipo.',
    translationFallback: 'Algunos platos aún no están traducidos.',
    vegetarian: 'vegetariano',
    vegan: 'vegano',
    spicy: 'picante',
  },
};

/** Locale used for price formatting per language. */
export const locales: Record<Lang, string> = {
  de: 'de-DE',
  en: 'en-GB',
  tr: 'tr-TR',
  ar: 'ar-u-nu-latn',
  it: 'it-IT',
  el: 'el-GR',
  es: 'es-ES',
};
