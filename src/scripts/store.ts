// Everything the site remembers lives in localStorage. These helpers keep the
// keys in one place and never throw (private browsing, full storage, bad JSON).

export const KEYS = {
  theme: 'theme',
  favs: 'fav-recipes',
  ratings: 'ratings',
  units: 'units',
  shopping: 'shopping-list',
  cookLog: 'cook-log',
  week: 'week-plan',
  pantry: 'pantry',
  timers: 'timers',
} as const;

export function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* storage full or blocked: nothing to do */ }
}

export interface ShoppingItem {
  id: string;
  text: string;
  recipe: string;
  slug: string;
  checked: boolean;
}

export interface CookLogEntry { made: string[]; notes: string }
export type CookLog = Record<string, CookLogEntry>;

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
export type Day = (typeof DAYS)[number];
export const DAY_LABELS: Record<Day, string> = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
export type WeekPlan = Record<Day, string[]>;

export function weekPlan(): WeekPlan {
  const w = read<Partial<WeekPlan>>(KEYS.week, {});
  return Object.fromEntries(DAYS.map((d) => [d, w[d] ?? []])) as WeekPlan;
}

export function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = read<ShoppingItem[]>(KEYS.shopping, []).filter((i) => !i.checked).length;
  badge.textContent = count > 0 ? String(count) : '';
  badge.style.display = count > 0 ? '' : 'none';
}

/** Add lines to the shopping list for a recipe, replacing that recipe's old lines. */
export function addToShoppingList(slug: string, recipe: string, lines: string[]) {
  const existing = read<ShoppingItem[]>(KEYS.shopping, []).filter((i) => i.slug !== slug);
  const fresh = lines.map((text) => ({ id: Math.random().toString(36).slice(2), text, recipe, slug, checked: false }));
  write(KEYS.shopping, [...existing, ...fresh]);
  updateCartBadge();
}

export function esc(s: unknown): string {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function toast(msg: string) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    el.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 z-[650] px-5 py-3 rounded-2xl bg-ink text-paper font-extrabold border-[2.5px] border-line shadow-sticker transition-opacity duration-300 opacity-0 pointer-events-none';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.remove('opacity-0');
  clearTimeout((el as HTMLElement & { _t?: number })._t);
  (el as HTMLElement & { _t?: number })._t = window.setTimeout(() => el!.classList.add('opacity-0'), 2600);
}
