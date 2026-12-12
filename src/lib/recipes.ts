// Build-time helpers that read recipe Markdown: ingredients, timings, tins, pairings.
import { getCollection, type CollectionEntry } from 'astro:content';
import { keysFor } from './pantry';

export type Recipe = CollectionEntry<'recipes'>;

export async function allRecipes(): Promise<Recipe[]> {
  const all = await getCollection('recipes');
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The raw lines under "## Ingredients" (sub-headings skipped), without the "- [ ]". */
export function ingredientLines(r: Recipe): string[] {
  const m = r.body.split(/^##\s+/m).find((s) => /^ingredients/i.test(s));
  if (!m) return [];
  return m
    .split('\n')
    .filter((l) => /^\s*[-*]\s/.test(l))
    .map((l) => l.replace(/^\s*[-*]\s+(\[[ xX]\]\s*)?/, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim())
    .filter(Boolean);
}

/** A "proper" recipe has ingredients and a method (guides and the Christmas plan don't). */
export function isCookable(r: Recipe): boolean {
  return ingredientLines(r).length > 0 && /^##\s+method/im.test(r.body);
}

export function pantryKeys(r: Recipe): string[] {
  return [...new Set(ingredientLines(r).flatMap(keysFor))];
}

/** "2 hours", "45 mins", "1.5 hrs", "1 hour 30 mins", "overnight" → minutes (or null). */
export function minutesIn(text?: string): number | null {
  if (!text) return null;
  let total = 0;
  let found = false;
  for (const m of text.matchAll(/(\d+(?:\.\d+)?)\s*(?:-|–|to)?\s*(\d+(?:\.\d+)?)?\s*(hours?|hrs?|h\b|minutes?|mins?|m\b|days?)/gi)) {
    const n = parseFloat(m[2] ?? m[1]);
    const u = m[3].toLowerCase();
    total += u.startsWith('d') ? n * 1440 : u.startsWith('h') ? n * 60 : n;
    found = true;
  }
  if (/overnight/i.test(text)) { total += 480; found = true; }
  return found ? Math.round(total) : null;
}

export function totalMinutes(r: Recipe): number | null {
  const a = minutesIn(r.data.prepTime);
  const b = minutesIn(r.data.cookTime);
  if (a === null && b === null) return null;
  return (a ?? 0) + (b ?? 0);
}

export function fmtMinutes(m: number | null): string {
  if (m === null) return '';
  if (m < 60) return `${m} min`;
  const h = m / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1)} hr${h > 1 ? 's' : ''}`;
}

// ── Tins ──────────────────────────────────────────────────────────────────────

export interface Tin { shape: 'round' | 'square' | 'rect'; w: number; h?: number; unit: 'in' | 'cm' }

/** Parse "8in round", "20cm square", "9x13in", or find a tin mentioned in the method. */
export function parseTin(text?: string): Tin | null {
  if (!text) return null;
  const rect = text.match(/(\d+(?:\.\d+)?)\s*(?:"|”|in(?:ch(?:es)?)?|cm)?\s*[x×]\s*(\d+(?:\.\d+)?)\s*("|”|in(?:ch(?:es)?)?|cm)/i);
  if (rect) return { shape: 'rect', w: +rect[1], h: +rect[2], unit: /cm/i.test(rect[3]) ? 'cm' : 'in' };
  const m = text.match(/(square|round|circular)?\s*(\d+(?:\.\d+)?)\s*("|”|-?inch(?:es)?\b|in\b|cm\b)\s*(square|round|circular)?\s*(?:cake |loose[- ]bottomed |springform |baking )?(tin|tray|pan|dish)?/i);
  if (!m || (!m[1] && !m[4] && !m[5])) return null;
  const shapeWord = (m[1] ?? m[4] ?? '').toLowerCase();
  const shape = shapeWord === 'square' ? 'square' : shapeWord ? 'round' : /tray/i.test(m[5] ?? '') ? 'square' : 'round';
  return { shape, w: +m[2], unit: /cm/i.test(m[3]) ? 'cm' : 'in' };
}

export function recipeTin(r: Recipe): Tin | null {
  return parseTin(r.data.tin) ?? parseTin(r.body.split(/^##\s+method/im)[1]);
}

// ── Pairings ──────────────────────────────────────────────────────────────────

type Protein = 'beef' | 'pork' | 'chicken' | 'lamb' | 'fish';

const PROTEINS: [Protein, RegExp][] = [
  ['beef', /\b(brisket|beef|short ?rib|steak|picanha)\b/i],
  ['pork', /\b(pork|gammon|ham|belly|pulled|ribs)\b/i],
  ['chicken', /\b(chicken|turkey|poultry|wings?)\b/i],
  ['lamb', /\blamb\b/i],
  ['fish', /\b(salmon|fish|prawns?)\b/i],
];

export const WOOD: Record<Protein, string[]> = {
  beef: ['Oak', 'Hickory', 'Cherry'],
  pork: ['Apple', 'Cherry', 'Hickory'],
  chicken: ['Apple', 'Cherry', 'Maple'],
  lamb: ['Cherry', 'Oak'],
  fish: ['Alder', 'Apple'],
};

export function proteinOf(r: Recipe): Protein | null {
  const hay = `${r.data.title} ${(r.data.tags ?? []).join(' ')}`;
  return PROTEINS.find(([, re]) => re.test(hay))?.[0] ?? null;
}

/** Which proteins a rub or sauce is meant for; generic ones go on everything smoked. */
function goesOn(r: Recipe): Protein[] {
  const p = proteinOf(r);
  return p ? [p] : ['beef', 'pork', 'chicken'];
}

export function woodFor(r: Recipe): string[] {
  if (r.data.wood?.length) return r.data.wood;
  if (r.data.category !== 'smoking') return [];
  const p = proteinOf(r);
  return p ? WOOD[p] : [];
}

/**
 * Rubs and sauces ↔ smoked meats. Uses `pairs:` in frontmatter, links between
 * recipes, and protein matching (a brisket rub goes on beef).
 */
export function pairsFor(r: Recipe, all: Recipe[]): Recipe[] {
  const out = new Map<string, Recipe>();
  const add = (x?: Recipe) => x && x.slug !== r.slug && out.set(x.slug, x);
  (r.data.pairs ?? []).forEach((s) => add(all.find((x) => x.slug === s)));
  const linked = [...r.body.matchAll(/\/recipes\/([\w-]+\/[\w-]+)/g)].map((m) => m[1]);
  linked.forEach((s) => add(all.find((x) => x.slug === s)));
  all.filter((x) => x.body.includes(`/recipes/${r.slug}`) || (x.data.pairs ?? []).includes(r.slug)).forEach(add);

  const isTopping = (x: Recipe) => x.data.category === 'rubs' || x.data.category === 'sauces';
  if (r.data.category === 'smoking' && isCookable(r)) {
    const p = proteinOf(r);
    if (p) all.filter((x) => isTopping(x) && goesOn(x).includes(p)).forEach(add);
  } else if (isTopping(r)) {
    const ps = goesOn(r);
    all.filter((x) => x.data.category === 'smoking' && isCookable(x) && ps.includes(proteinOf(x) as Protein)).forEach(add);
  }
  return [...out.values()];
}
