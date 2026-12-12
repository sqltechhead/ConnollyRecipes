// Category metadata and the drawn sticker for each one.
// Stickers replace the old emoji placeholders on cards without a photo.

export type Category = 'smoking' | 'cakes' | 'traybakes' | 'breads' | 'cooking' | 'rubs' | 'sauces';

export interface CategoryMeta {
  label: string;
  colour: string;
  desc: string;
  house: 'smokehouse' | 'bakehouse' | 'kitchen';
}

export const CATEGORIES: Record<Category, CategoryMeta> = {
  smoking:   { label: 'Smoking',    colour: '#ff6b35', desc: 'Low and slow smoked meats',       house: 'smokehouse' },
  cakes:     { label: 'Cakes',      colour: '#ff8fb8', desc: 'Cakes, tarts and sweet treats',   house: 'bakehouse' },
  traybakes: { label: 'Tray Bakes', colour: '#ffb347', desc: 'Brownies, slices and tray bakes', house: 'bakehouse' },
  breads:    { label: 'Breads',     colour: '#f2c46d', desc: 'Breads, buns and doughs',         house: 'bakehouse' },
  cooking:   { label: 'Cooking',    colour: '#6fa8ff', desc: 'Everyday cooking and Sunday roasts', house: 'kitchen' },
  rubs:      { label: 'Rubs',       colour: '#e6452e', desc: 'Dry rubs and seasonings',         house: 'smokehouse' },
  sauces:    { label: 'Sauces',     colour: '#7cc67a', desc: 'BBQ sauces and condiments',       house: 'smokehouse' },
};

export const CATEGORY_ORDER = Object.keys(CATEGORIES) as Category[];

export function meta(cat: string): CategoryMeta {
  return CATEGORIES[cat as Category] ?? CATEGORIES.cooking;
}

const INK = '#2b1d16';
const k = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

// Each body is drawn in a 100×100 box. `C` is replaced with the category colour.
const BODIES: Record<Category, string> = {
  smoking: `
    <path d="M50 7C59 24 77 33 77 57c0 20-12 34-27 34S23 77 23 59c0-14 8-21 12-29 2 12 8 16 12 16-4-12-3-26 3-39Z" fill="C" ${k}/>
    <path d="M50 51c6 8 12 12 12 20 0 8-6 13-12 13s-12-5-12-12c0-6 4-10 6-14 2 6 4 8 6 8 0-5-1-10 0-15Z" fill="#f5c242" ${k}/>`,
  cakes: `
    <path d="M12 47 86 31l2 47-74 8Z" fill="C" ${k}/>
    <path d="M12 47 86 31l1 13c-8 7-14-2-22 4s-14-2-22 4-16-2-30 6Z" fill="#fff6fa" ${k}/>
    <path d="M14 70 87 61" ${k} fill="none"/>
    <path d="M63 22c0-6 4-10 9-12" ${k} fill="none"/>
    <circle cx="62" cy="27" r="8" fill="#e6452e" ${k}/>`,
  traybakes: `
    <rect x="16" y="22" width="68" height="60" rx="9" fill="C" ${k}/>
    <rect x="22" y="28" width="56" height="34" rx="6" fill="#6b3f2a" ${k}/>
    <rect x="30" y="36" width="9" height="7" rx="2" fill="#fff3dd" ${k}/>
    <rect x="52" y="34" width="8" height="8" rx="2" fill="#fff3dd" ${k}/>
    <rect x="44" y="48" width="9" height="7" rx="2" fill="#fff3dd" ${k}/>
    <rect x="64" y="47" width="7" height="7" rx="2" fill="#fff3dd" ${k}/>`,
  breads: `
    <path d="M12 62c0-25 17-37 38-37s38 12 38 37v18H12Z" fill="C" ${k}/>
    <path d="M30 44l9 10M46 40l9 11M62 42l8 10" ${k} fill="none"/>
    <path d="M12 72h76" ${k} fill="none"/>`,
  cooking: `
    <path d="M70 51l24-8 3 8-24 9Z" fill="#6b4a3a" ${k}/>
    <circle cx="42" cy="55" r="31" fill="C" ${k}/>
    <path d="M28 52c-2-10 8-16 16-13 8-6 20 0 18 10 6 6 0 18-10 16-6 8-20 4-20-4-8-1-9-8-4-9Z" fill="#fffdf7" ${k}/>
    <circle cx="44" cy="54" r="7" fill="#f5c242" ${k}/>`,
  rubs: `
    <path d="M31 22h38l2 18H29Z" fill="#d9d2c7" ${k}/>
    <path d="M29 40h42l4 48H25Z" fill="C" ${k}/>
    <rect x="33" y="54" width="34" height="18" rx="4" fill="#fffdf7" ${k}/>
    <circle cx="42" cy="30" r="1.8" fill="${INK}"/><circle cx="50" cy="28" r="1.8" fill="${INK}"/><circle cx="58" cy="30" r="1.8" fill="${INK}"/>`,
  sauces: `
    <path d="M45 6h10l1 12h-12Z" fill="#f5c242" ${k}/>
    <path d="M40 18h20c12 6 16 16 16 28v38c0 5-3 8-8 8H32c-5 0-8-3-8-8V46c0-12 4-22 16-28Z" fill="C" ${k}/>
    <rect x="30" y="50" width="40" height="24" rx="5" fill="#fffdf7" ${k}/>
    <path d="M43 68c0-8 6-13 14-13-1 8-6 13-14 13Z" fill="#e6452e" ${k}/>`,
};

let n = 0;

/**
 * A die-cut sticker as an SVG string: white paper edge and a hard ink shadow,
 * both made with an SVG filter so every icon gets the same edge.
 */
export function stickerSvg(cat: string, size = 96, opts: { title?: string; colour?: string } = {}): string {
  const c = (cat in BODIES ? cat : 'cooking') as Category;
  const id = `cut${++n}`;
  const body = BODIES[c].replace(/"C"/g, `"${opts.colour ?? CATEGORIES[c].colour}"`);
  const label = opts.title ? `<title>${opts.title}</title>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 120 120" width="${size}" height="${size}" role="img" aria-hidden="${opts.title ? 'false' : 'true'}">${label}
  <defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">
    <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/>
    <feOffset in="d" dx="3" dy="4" result="o"/><feFlood flood-color="${INK}"/><feComposite in2="o" operator="in" result="sh"/>
    <feFlood flood-color="#fffdf7"/><feComposite in2="d" operator="in" result="edge"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="edge"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter></defs>
  <g filter="url(#${id})">${body}</g></svg>`;
}
