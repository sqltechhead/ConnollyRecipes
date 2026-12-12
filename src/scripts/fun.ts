// Small celebrations: confetti and a burst of hearts. Both respect reduced motion.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLOURS = ['#ff6b35', '#ff8fb8', '#f5c242', '#7cc67a', '#6fa8ff', '#e6452e'];

export function confetti(count = 90) {
  if (reduced()) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'confetti-piece';
    const size = 6 + Math.random() * 8;
    p.style.left = `${Math.random() * 100}vw`;
    p.style.width = `${size}px`;
    p.style.height = `${size * (Math.random() > 0.5 ? 0.45 : 1)}px`;
    p.style.background = COLOURS[i % COLOURS.length];
    p.style.borderRadius = Math.random() > 0.6 ? '50%' : '2px';
    p.style.setProperty('--dx', `${(Math.random() - 0.5) * 40}vw`);
    p.style.setProperty('--r', `${Math.random() * 900 - 450}deg`);
    p.style.setProperty('--t', `${1.6 + Math.random() * 1.6}s`);
    p.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 4000);
  }
}

export function hearts(from: Element) {
  if (reduced()) return;
  const r = from.getBoundingClientRect();
  for (let i = 0; i < 9; i++) {
    const h = document.createElement('span');
    h.className = 'heart-particle';
    h.textContent = i % 3 === 0 ? '💛' : '❤️';
    h.style.left = `${r.left + r.width / 2 - 8}px`;
    h.style.top = `${r.top + r.height / 2 - 8}px`;
    const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.4;
    h.style.setProperty('--dx', `${Math.cos(a) * (36 + Math.random() * 26)}px`);
    h.style.setProperty('--dy', `${Math.sin(a) * (36 + Math.random() * 26) - 20}px`);
    h.style.setProperty('--r', `${Math.random() * 60 - 30}deg`);
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }
}
