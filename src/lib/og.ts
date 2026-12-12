// Share cards: a 1200×630 PNG per recipe, built at build time with satori + resvg,
// so a link pasted into WhatsApp or Messages shows a proper preview.
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { meta, stickerSvg } from './categories';

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, props: Record<string, unknown> = {}, ...children: unknown[]): Node => ({
  type,
  props: { ...props, children: children.length === 1 ? children[0] : children },
});

const font = (pkg: string, file: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules', pkg, 'files', file));
let fonts: { name: string; data: Buffer; weight: 400 | 700 | 800 | 900; style: 'normal' }[] | null = null;
const loadFonts = () =>
  (fonts ??= [
    { name: 'Fraunces', data: font('@fontsource/fraunces', 'fraunces-latin-900-normal.woff'), weight: 900, style: 'normal' },
    { name: 'Nunito', data: font('@fontsource/nunito', 'nunito-latin-800-normal.woff'), weight: 800, style: 'normal' },
    { name: 'Nunito', data: font('@fontsource/nunito', 'nunito-latin-900-normal.woff'), weight: 900, style: 'normal' },
  ]);

const INK = '#2b1d16';
const PAPER = '#fbf3e4';

function photo(image?: string): string | null {
  if (!image) return null;
  const file = path.join(process.cwd(), 'public', image);
  if (!fs.existsSync(file)) return null;
  const ext = path.extname(file).slice(1).toLowerCase().replace('jpg', 'jpeg');
  if (!['jpeg', 'png'].includes(ext)) return null;
  return `data:image/${ext};base64,${fs.readFileSync(file).toString('base64')}`;
}

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

const tag = (text: string, bg: string, rotate: number) =>
  h('div', {
    style: {
      display: 'flex', padding: '8px 18px', background: bg, color: INK, border: `4px solid ${INK}`, borderRadius: 14,
      boxShadow: `4px 4px 0 ${INK}`, fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, textTransform: 'uppercase',
      letterSpacing: 1, transform: `rotate(${rotate}deg)`, marginRight: 14,
    },
  }, text);

export interface CardInput {
  title: string;
  category?: string;
  image?: string;
  tags: string[];
  eyebrow?: string;
}

export async function renderCard(input: CardInput): Promise<Buffer> {
  const cat = input.category ? meta(input.category) : null;
  const colour = cat?.colour ?? '#e6452e';
  const img = photo(input.image);
  const size = input.title.length > 34 ? 60 : input.title.length > 20 ? 72 : 88;

  const right = img
    ? h('div', { style: { display: 'flex', flexShrink: 0, width: 412, position: 'relative', transform: 'rotate(3deg)', background: '#fffdf7', border: `5px solid ${INK}`, padding: 16, paddingBottom: 56, boxShadow: `10px 12px 0 ${INK}` } },
        h('img', { src: img, width: 370, height: 370, style: { width: 370, height: 370, objectFit: 'cover', border: `3px solid ${INK}` } }),
        h('div', { style: { position: 'absolute', top: -22, left: 120, width: 170, height: 44, background: 'rgba(245,194,66,0.85)', transform: 'rotate(-4deg)' } }))
    : h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 400, height: 400, flexShrink: 0, background: colour, border: `5px solid ${INK}`, borderRadius: 40, boxShadow: `10px 12px 0 ${INK}`, transform: 'rotate(3deg)' } },
        h('img', { src: svgUri(stickerSvg(input.category ?? 'smoking', 280)), width: 280, height: 280 }));

  const tree = h('div', {
    style: { width: 1200, height: 630, display: 'flex', alignItems: 'center', background: PAPER, padding: '0 70px', fontFamily: 'Nunito', color: INK, position: 'relative' },
  },
    h('div', { style: { position: 'absolute', left: 0, top: 0, width: 1200, height: 18, background: colour, borderBottom: `4px solid ${INK}` } }),
    h('div', { style: { display: 'flex', flexDirection: 'column', width: 600, flexShrink: 0, marginRight: 60 } },
      h('div', { style: { display: 'flex', fontSize: 26, fontWeight: 900, letterSpacing: 5, textTransform: 'uppercase', color: '#e6452e', marginBottom: 18 } }, input.eyebrow ?? 'Connolly Recipes'),
      h('div', { style: { display: 'flex', fontFamily: 'Fraunces', fontWeight: 900, fontSize: size, lineHeight: 0.98, letterSpacing: -1.5, marginBottom: 34 } }, input.title),
      h('div', { style: { display: 'flex', flexWrap: 'wrap' } }, ...input.tags.map((t, i) => tag(t, i === 0 ? colour : i === 1 ? '#f5c242' : '#fffdf7', i % 2 ? 2 : -2))),
      h('div', { style: { display: 'flex', marginTop: 44, fontSize: 26, fontWeight: 800, color: '#5a4436' } }, 'connollyrecipes.co.uk'),
    ),
    right,
  );

  const svg = await satori(tree as never, { width: 1200, height: 630, fonts: loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
