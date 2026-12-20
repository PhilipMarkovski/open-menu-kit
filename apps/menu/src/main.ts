import './style.css';
import {
  additiveLabel,
  additiveLegend,
  allergenLegend,
  allergens as allAllergens,
  formatAllergens,
  getAdditive,
  getAllergen,
  isAdditiveId,
  isAllergenId,
  isLang,
  isRtl,
  withoutAllergens,
  type AdditiveId,
  type AllergenId,
  type Lang,
} from 'eu-food-allergens';
import { locales, ui } from './i18n';

/* ---------- Types for menu.json ---------- */

type Localized = Partial<Record<Lang, string>>;

interface MenuItem {
  id: string;
  name: Localized;
  description?: Localized;
  price: number;
  allergens?: AllergenId[];
  additives?: AdditiveId[];
  tags?: Array<'vegetarian' | 'vegan' | 'spicy'>;
}

interface Category {
  id: string;
  name: Localized;
  items: MenuItem[];
}

interface MenuData {
  restaurant: {
    name: string;
    tagline?: Localized;
    currency: string;
    defaultLang: Lang;
    languages: Lang[];
  };
  categories: Category[];
}

/* ---------- State ---------- */

const STORAGE_KEY = 'open-menu-kit:lang';
const params = new URLSearchParams(location.search);
const table = params.get('tisch') ?? params.get('table');

let data: MenuData;
let lang: Lang = 'de';
const excluded = new Set<AllergenId>();

/* ---------- Helpers ---------- */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> & { className?: string } = {},
  children: Array<Node | string> = [],
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

/** Text in the current language, falling back to English, then the default language. */
function t(text: Localized | undefined): { value: string; fallback: boolean } {
  if (!text) return { value: '', fallback: false };
  const own = text[lang];
  if (own) return { value: own, fallback: false };
  const value = text.en ?? text[data.restaurant.defaultLang] ?? Object.values(text)[0] ?? '';
  return { value, fallback: true };
}

function price(value: number): string {
  return new Intl.NumberFormat(locales[lang], { style: 'currency', currency: data.restaurant.currency }).format(value);
}

function readStoredLang(): Lang | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

function storeLang(value: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* storage unavailable – ignore */
  }
}

function pickInitialLang(available: Lang[], fallback: Lang): Lang {
  const fromUrl = params.get('lang');
  const fromBrowser = navigator.language.slice(0, 2);
  for (const candidate of [fromUrl, readStoredLang(), fromBrowser]) {
    if (isLang(candidate) && available.includes(candidate)) return candidate;
  }
  return fallback;
}

/** Drops unknown allergen/additive ids so a typo in menu.json never breaks the page. */
function sanitize(menu: MenuData): MenuData {
  for (const category of menu.categories) {
    for (const item of category.items) {
      const badAllergens = (item.allergens ?? []).filter((id) => !isAllergenId(id));
      const badAdditives = (item.additives ?? []).filter((id) => !isAdditiveId(id));
      if (badAllergens.length || badAdditives.length) {
        console.warn(`menu.json: unknown ids in "${item.id}"`, { badAllergens, badAdditives });
      }
      item.allergens = (item.allergens ?? []).filter(isAllergenId);
      item.additives = (item.additives ?? []).filter(isAdditiveId);
    }
  }
  return menu;
}

/* ---------- Rendering ---------- */

function renderHeader(): void {
  const text = ui[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
  document.title = data.restaurant.name;

  $('restaurant-name').textContent = data.restaurant.name;
  const tagline = $('tagline');
  tagline.textContent = t(data.restaurant.tagline).value;
  tagline.dir = 'auto';
  $('lang-label').textContent = text.language;
  document.querySelector('.skip')!.textContent = text.skip;

  const select = $<HTMLSelectElement>('lang-select');
  select.replaceChildren(
    ...data.restaurant.languages.map((code) =>
      el('option', { value: code, textContent: ui[code].languageName, selected: code === lang }),
    ),
  );

  const badge = $('table-badge');
  badge.hidden = !table;
  if (table) badge.textContent = `${text.table} ${table}`;

  const nav = $('category-nav');
  nav.setAttribute('aria-label', text.categories);
  nav.replaceChildren(
    ...data.categories.map((c) => el('a', { href: `#cat-${c.id}`, textContent: t(c.name).value })),
  );
}

function renderFilter(): void {
  const text = ui[lang];
  $('filter-title').textContent = text.filterTitle;

  const usedIds = new Set(data.categories.flatMap((c) => c.items.flatMap((i) => i.allergens ?? [])));
  const chips = allAllergens
    .filter((a) => usedIds.has(a.id))
    .map((a) => {
      const active = excluded.has(a.id);
      const button = el('button', {
        type: 'button',
        className: `chip${active ? ' chip--active' : ''}`,
        textContent: a.label[lang],
      });
      button.setAttribute('aria-pressed', String(active));
      button.addEventListener('click', () => {
        if (excluded.has(a.id)) excluded.delete(a.id);
        else excluded.add(a.id);
        renderFilter();
        renderMenu();
      });
      return button;
    });
  $('filter-chips').replaceChildren(...chips);

  const reset = $<HTMLButtonElement>('filter-reset');
  reset.hidden = excluded.size === 0;
  reset.textContent = text.resetFilter;
}

function renderItem(item: MenuItem): HTMLElement {
  const name = t(item.name);
  const description = t(item.description);
  const tags = (item.tags ?? []).map((tag) => el('span', { className: `tag tag--${tag}`, textContent: ui[lang][tag] }));

  const allergenLine = formatAllergens(item.allergens ?? [], lang);
  const codes = [
    ...(item.allergens ?? []).map((id) => getAllergen(id).code),
    ...(item.additives ?? []).map((id) => String(getAdditive(id).code)),
  ];

  const info = el('p', { className: 'item__info' });
  if (allergenLine) info.append(allergenLine);
  const additiveText = (item.additives ?? []).map((id) => additiveLabel(id, lang)).join(', ');
  if (additiveText) info.append(allergenLine ? ' · ' : '', additiveText);

  return el('li', { className: 'item' }, [
    el('div', { className: 'item__head' }, [
      el('h3', { className: 'item__name' }, [
        el('span', { textContent: name.value, lang: name.fallback ? 'en' : lang, dir: 'auto' }),
        codes.length ? el('sup', { className: 'item__codes', textContent: codes.join(',') }) : '',
      ]),
      el('span', { className: 'item__price', textContent: price(item.price) }),
    ]),
    description.value ? el('p', { className: 'item__desc', textContent: description.value, dir: 'auto' }) : '',
    tags.length ? el('div', { className: 'item__tags' }, tags) : '',
    info.childNodes.length ? info : '',
  ]);
}

function renderMenu(): void {
  const text = ui[lang];
  let fallbackUsed = false;
  const sections: HTMLElement[] = [];

  for (const category of data.categories) {
    const items = withoutAllergens(category.items, excluded);
    if (items.length === 0) continue;
    fallbackUsed ||= items.some((i) => t(i.name).fallback);
    sections.push(
      el('section', { className: 'category', id: `cat-${category.id}` }, [
        el('h2', { className: 'category__title', textContent: t(category.name).value }),
        el('ul', { className: 'items' }, items.map(renderItem)),
      ]),
    );
  }

  if (sections.length === 0) {
    sections.push(el('p', { className: 'empty', textContent: text.noResults }));
  }
  if (fallbackUsed) {
    sections.unshift(el('p', { className: 'note', textContent: text.translationFallback }));
  }
  $('menu').replaceChildren(...sections);
}

function renderLegend(): void {
  const text = ui[lang];
  const items = data.categories.flatMap((c) => c.items);
  const usedAllergens = items.flatMap((i) => i.allergens ?? []);
  const usedAdditives = items.flatMap((i) => i.additives ?? []);

  const list = (entries: Array<{ code: string; label: string }>) =>
    el('dl', { className: 'legend__list' }, entries.flatMap((e) => [
      el('dt', { textContent: e.code }),
      el('dd', { textContent: e.label }),
    ]));

  $('legend').replaceChildren(
    el('p', { className: 'legend__ask', textContent: text.askStaff }),
    el('div', { className: 'legend__cols' }, [
      el('div', {}, [el('h2', { textContent: text.allergensHeading }), list(allergenLegend(lang, usedAllergens))]),
      usedAdditives.length
        ? el('div', {}, [el('h2', { textContent: text.additivesHeading }), list(additiveLegend(lang, usedAdditives))])
        : '',
    ]),
  );
}

function render(): void {
  renderHeader();
  renderFilter();
  renderMenu();
  renderLegend();
}

/* ---------- Start ---------- */

async function start(): Promise<void> {
  const response = await fetch('./menu.json');
  if (!response.ok) throw new Error(`menu.json could not be loaded (${response.status})`);
  data = sanitize((await response.json()) as MenuData);
  lang = pickInitialLang(data.restaurant.languages, data.restaurant.defaultLang);

  $<HTMLSelectElement>('lang-select').addEventListener('change', (event) => {
    const value = (event.target as HTMLSelectElement).value;
    if (!isLang(value)) return;
    lang = value;
    storeLang(lang);
    render();
  });
  $('filter-reset').addEventListener('click', () => {
    excluded.clear();
    renderFilter();
    renderMenu();
  });

  render();
}

start().catch((error: unknown) => {
  console.error(error);
  $('menu').replaceChildren(el('p', { className: 'empty', textContent: String(error) }));
});

