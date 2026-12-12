// Tap-to-start timers. Several can run at once; they live in a dock that persists
// across page navigation (the dock element uses transition:persist), and their end
// times are saved so a reload or a closed tab doesn't lose them.
import { KEYS, read, write, esc } from './store';

export interface Timer {
  id: string;
  label: string;
  recipe?: string;
  slug?: string;
  total: number;        // seconds
  end: number | null;   // epoch ms while running
  left: number;         // seconds remaining while paused
  done?: boolean;
}

let timers: Timer[] = [];
let tick: number | undefined;
let wake: WakeLockSentinel | null = null;
let audio: AudioContext | null = null;
let lastBeep = 0;

const save = () => write(KEYS.timers, timers);
const remaining = (t: Timer) => (t.end ? Math.max(0, Math.round((t.end - Date.now()) / 1000)) : t.left);

export function fmt(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const p = (x: number) => String(x).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(s)}` : `${m}:${p(s)}`;
}

/** "3 hours", "25-30 minutes", "1.5 hrs", "90 secs" → seconds (upper bound of a range). */
export function durationsIn(text: string): { seconds: number; label: string }[] {
  const out: { seconds: number; label: string }[] = [];
  const re = /(\d+(?:\.\d+)?)(?:\s*(?:-|–|to)\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|minutes?|mins?|seconds?|secs?)\b/gi;
  for (const m of text.matchAll(re)) {
    const n = parseFloat(m[2] ?? m[1]);
    const u = m[3].toLowerCase();
    const seconds = Math.round(u.startsWith('h') ? n * 3600 : u.startsWith('m') ? n * 60 : n);
    if (seconds < 10 || seconds > 48 * 3600) continue;
    const label = u.startsWith('h') ? `${n} hr${n === 1 ? '' : 's'}` : u.startsWith('m') ? `${n} min` : `${n} sec`;
    out.push({ seconds, label });
  }
  return out;
}

function beep() {
  try {
    audio ??= new AudioContext();
    const now = audio.currentTime;
    [0, 0.18, 0.36].forEach((d, i) => {
      const o = audio!.createOscillator();
      const g = audio!.createGain();
      o.type = 'triangle';
      o.frequency.value = i === 2 ? 1046 : 784;
      g.gain.setValueAtTime(0.0001, now + d);
      g.gain.exponentialRampToValueAtTime(0.3, now + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + d + 0.16);
      o.connect(g).connect(audio!.destination);
      o.start(now + d);
      o.stop(now + d + 0.18);
    });
  } catch { /* no audio: vibration and the visual alert still happen */ }
}

async function holdWake(on: boolean) {
  try {
    if (on && !wake && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen');
    if (!on && wake) { await wake.release(); wake = null; }
  } catch { /* refused or unsupported */ }
}

function finish(t: Timer) {
  t.done = true;
  t.end = null;
  t.left = 0;
  navigator.vibrate?.([300, 150, 300, 150, 300]);
  beep();
  lastBeep = Date.now();
  if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
    new Notification('⏰ Timer done', { body: `${t.label}${t.recipe ? ` · ${t.recipe}` : ''}` });
  }
}

function loop() {
  let changed = false;
  for (const t of timers) {
    if (t.end && !t.done && Date.now() >= t.end) { finish(t); changed = true; }
  }
  // Keep nagging gently every 4s while a finished timer hasn't been dismissed
  if (timers.some((t) => t.done) && Date.now() - lastBeep > 4000) { beep(); lastBeep = Date.now(); }
  if (changed) save();
  holdWake(timers.some((t) => t.end));
  render();
  document.title = timers.some((t) => t.done) ? '⏰ Timer done!' : (document.querySelector('meta[name="page-title"]') as HTMLMetaElement | null)?.content ?? document.title;
}

export function start(label: string, seconds: number, meta: { recipe?: string; slug?: string } = {}) {
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
  audio ??= new AudioContext(); // unlock audio on a user gesture
  timers.push({ id: Math.random().toString(36).slice(2), label, total: seconds, end: Date.now() + seconds * 1000, left: seconds, ...meta });
  save();
  loop();
}

function render() {
  const dock = document.getElementById('timer-dock');
  if (!dock) return;
  dock.hidden = timers.length === 0;
  dock.innerHTML = timers
    .map((t) => {
      const left = remaining(t);
      const pct = t.total ? 100 - (left / t.total) * 100 : 100;
      return `<div class="timer-pill ${t.done ? 'is-done' : ''}" data-id="${t.id}">
        <div class="timer-bar" style="width:${pct}%"></div>
        <div class="timer-body">
          <span class="timer-time">${t.done ? 'Done!' : fmt(left)}</span>
          <span class="timer-label">${esc(t.label)}${t.recipe ? `<small>${esc(t.recipe)}</small>` : ''}</span>
        </div>
        ${t.done ? '' : `<button data-act="toggle" aria-label="${t.end ? 'Pause' : 'Resume'} timer">${t.end ? '❚❚' : '▶'}</button>`}
        <button data-act="remove" aria-label="${t.done ? 'Dismiss' : 'Cancel'} timer">✕</button>
      </div>`;
    })
    .join('');
  document.querySelectorAll<HTMLElement>('.timer-chip').forEach((chip) => {
    chip.classList.toggle('running', timers.some((t) => !t.done && t.label === chip.dataset.label && t.slug === chip.dataset.slug));
  });
}

export function initTimers() {
  if ((window as Window & { __timers?: boolean }).__timers) return render();
  (window as Window & { __timers?: boolean }).__timers = true;
  timers = read<Timer[]>(KEYS.timers, []);
  document.getElementById('timer-dock')?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-act]');
    const id = b?.closest<HTMLElement>('[data-id]')?.dataset.id;
    const t = timers.find((x) => x.id === id);
    if (!b || !t) return;
    if (b.dataset.act === 'remove') timers = timers.filter((x) => x !== t);
    if (b.dataset.act === 'toggle') {
      if (t.end) { t.left = remaining(t); t.end = null; }
      else t.end = Date.now() + t.left * 1000;
    }
    save();
    loop();
  });
  // Delegated: any .timer-chip on any page starts a timer
  document.addEventListener('click', (e) => {
    const chip = (e.target as HTMLElement).closest<HTMLElement>('.timer-chip');
    if (!chip) return;
    e.preventDefault();
    start(chip.dataset.label ?? 'Timer', Number(chip.dataset.seconds), { recipe: chip.dataset.recipe, slug: chip.dataset.slug });
  });
  tick = window.setInterval(loop, 500);
  loop();
}

/** Add a timer chip after each duration found in an element's text. */
export function addChips(el: Element, meta: { recipe: string; slug: string }) {
  const found = durationsIn(el.textContent ?? '');
  for (const d of found) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'timer-chip no-print';
    b.dataset.seconds = String(d.seconds);
    b.dataset.label = d.label;
    b.dataset.recipe = meta.recipe;
    b.dataset.slug = meta.slug;
    b.setAttribute('aria-label', `Start a ${d.label} timer`);
    b.innerHTML = `<span aria-hidden="true">⏲</span>${d.label}`;
    el.appendChild(b);
  }
}
