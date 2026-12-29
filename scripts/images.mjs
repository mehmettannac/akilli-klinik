// Projenin tüm çizimleri burada SVG olarak tanımlı; sharp ile WebP'ye çevrilir. Stok görsel yok.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const C = { ink: '#1b2150', cobalt: '#2a43cf', leaf: '#c5e6b0', leaf2: '#8fc07a', green: '#4f9a5f', dark: '#22603f', sun: '#ffc83d', mist: '#e8edf7', sky: '#dbe4fb', paper: '#fff', line: '#c6cee4' };
const out = 'public/img';
await mkdir(out, { recursive: true });
async function save(name, w, h, body) {
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`);
  for (const k of [w, w / 2]) await sharp(svg, { density: 96 }).resize(k).webp({ quality: 82 }).toFile(`${out}/${name}-${k}.webp`);
}
const tree = (x, y, r) => `<path d="M${x} ${y + r}V${y + r * 2.4}" stroke="${C.ink}" stroke-width="${r * .14}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.green}"/><circle cx="${x - r * .5}" cy="${y + r * .45}" r="${r * .62}" fill="${C.dark}"/><circle cx="${x + r * .45}" cy="${y - r * .35}" r="${r * .4}" fill="${C.leaf2}"/>`;

// Doktor portreleri
const portrait = ({ bg, skin, shade, hair, top, style, glasses, beard }) => {
  const back = { long: `<path d="M190 330q0-170 130-170t130 170v210q-130 50-260 0z" fill="${hair}"/>`, bun: `<circle cx="320" cy="140" r="58" fill="${hair}"/>`, scarf: `<path d="M178 340q0-190 142-190t142 190l24 250H154z" fill="${hair}"/>` }[style] || '';
  const front = { long: `<path d="M208 330q4-140 112-140t112 140q-30-74-96-92-50 60-128 92z" fill="${hair}"/>`, bun: `<path d="M206 322q6-140 114-140t114 140q-40-80-114-80t-114 80z" fill="${hair}"/>`, short: `<path d="M202 330q-8-160 118-160 130 0 118 160l-16-4q-4-60-34-82-70 22-140 0-26 26-30 82z" fill="${hair}"/>`, curl: [[222,262],[238,212],[280,180],[330,172],[380,188],[412,226],[424,274]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="36" fill="${hair}"/>`).join(''), scarf: `<path d="M202 350q0-168 118-168t118 168q-6-116-118-116t-118 116z" fill="${hair}"/>` }[style];
  return `<rect width="640" height="800" fill="${bg}"/>${back}
  <path d="M272 420h96v120h-96z" fill="${shade}"/>
  <path d="M90 800q6-230 170-272l60 60 60-60q164 42 170 272z" fill="${C.paper}"/>
  <path d="M250 530l70 200 70-200-22-14-48 44-48-44z" fill="${top}"/>
  <path d="M250 528l-34 66 60 34-22 40 66 132M390 528l34 66-60 34 22 40-66 132" fill="none" stroke="${C.line}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M212 320q0-118 108-118t108 118q0 150-108 150T212 320z" fill="${skin}"/>
  ${beard ? `<path d="M212 330q4 150 108 150t108-150q-12 66-48 72-60-22-120 0-36-6-48-72z" fill="${hair}"/>` : ''}
  ${front}
  <g fill="${C.ink}"><circle cx="278" cy="334" r="8"/><circle cx="362" cy="334" r="8"/></g>
  <path d="M258 306q20-14 40 0M342 306q20-14 40 0" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M322 340l-10 42h18" fill="none" stroke="${shade}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M288 412q32 26 64 0" fill="none" stroke="${beard ? C.paper : C.ink}" stroke-width="7" stroke-linecap="round"/>
  ${glasses ? `<g fill="none" stroke="${C.ink}" stroke-width="6"><circle cx="276" cy="336" r="32"/><circle cx="364" cy="336" r="32"/><path d="M308 332h24"/></g>` : ''}
  <path d="M238 556q-26 130 40 150M402 556q30 90-6 134" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><circle cx="394" cy="704" r="19" fill="${C.sun}" stroke="${C.ink}" stroke-width="8"/>
  <rect x="440" y="650" width="64" height="44" rx="5" fill="${C.cobalt}"/>`;
};
const docs = {
  elif:  { bg: C.leaf, skin: '#f0c6a4', shade: '#dba982', hair: '#4a2c22', top: C.cobalt, style: 'long' },
  kerem: { bg: C.sun,  skin: '#d9a67d', shade: '#bf8a61', hair: '#23202b', top: C.dark, style: 'short', beard: true, glasses: true },
  nil:   { bg: C.sky,  skin: '#c98f66', shade: '#ad744e', hair: '#1f1a22', top: C.sun, style: 'bun' },
  tarik: { bg: C.leaf, skin: '#e9bd98', shade: '#d09d75', hair: '#8d8f9f', top: C.ink, style: 'curl', glasses: true },
  asya:  { bg: C.sun,  skin: '#f2cdb0', shade: '#dcae8c', hair: C.cobalt, top: C.leaf, style: 'scarf' },
};
for (const [k, v] of Object.entries(docs)) await save(`dr-${k}`, 640, 800, portrait(v));

// Kardiyoloji odası
const arch = (x, y, w, h, fill, extra = '') => `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${fill}" ${extra}/>`;
await save('kardiyoloji', 1200, 900, `<rect width="1200" height="900" fill="${C.sky}"/><rect y="690" width="1200" height="210" fill="${C.ink}"/>
 <clipPath id="w"><path d="M110 600V310a170 170 0 0 1 340 0v290z"/></clipPath><g clip-path="url(#w)"><rect x="100" y="100" width="360" height="520" fill="${C.leaf}"/>${tree(230, 370, 88)}${tree(390, 440, 56)}</g>
 ${arch(110, 140, 340, 460, 'none', `stroke="${C.ink}" stroke-width="16"`)}<path d="M280 140V600M110 400H450" stroke="${C.ink}" stroke-width="8"/>
 <rect x="560" y="150" width="500" height="270" rx="14" fill="${C.ink}"/><rect x="580" y="170" width="460" height="230" rx="4" fill="#26307a"/>
 <clipPath id="s"><rect x="580" y="170" width="460" height="230"/></clipPath><path clip-path="url(#s)" d="M580 300h80l18-22 18 22h34l16 24 26-124 28 156 18-56h36l20-26 22 26h40l16 24 26-124 28 156 18-56h56" fill="none" stroke="${C.sun}" stroke-width="8" stroke-linejoin="round"/>
 <path d="M810 420v50" stroke="${C.ink}" stroke-width="18"/>
 <path d="M520 560l150-10v40H520z" fill="${C.sun}"/><path d="M500 590h560a14 14 0 0 1 14 14v36H500z" fill="${C.paper}"/><rect x="500" y="636" width="574" height="24" fill="${C.cobalt}"/><path d="M560 660v110M1010 660v110" stroke="${C.line}" stroke-width="18"/><path d="M520 770h90M965 770h90" stroke="${C.line}" stroke-width="18" stroke-linecap="round"/>
 <rect x="1096" y="470" width="70" height="300" rx="8" fill="${C.paper}"/><rect x="1108" y="490" width="46" height="60" fill="${C.leaf}"/><circle cx="1131" cy="590" r="12" fill="${C.sun}"/>`);

// Avlu kesiti
await save('avlu', 1200, 900, `<rect width="1200" height="900" fill="${C.sky}"/><circle cx="960" cy="150" r="70" fill="${C.sun}"/>
 <rect x="0" y="250" width="1200" height="520" fill="${C.paper}"/><path d="M0 250H1200" stroke="${C.ink}" stroke-width="22"/>
 ${[40, 330, 620, 910].map((x, i) => arch(x, 330, 250, 440, [C.leaf, C.sun, C.mist, C.leaf][i], `stroke="${C.ink}" stroke-width="12"`)).join('')}
 <rect y="770" width="1200" height="130" fill="${C.leaf2}"/>${tree(240, 520, 120)}${tree(1010, 590, 80)}
 <path d="M500 740h240v18H500zM524 758v52M716 758v52" stroke="${C.ink}" stroke-width="12" fill="${C.cobalt}"/>`);

// Paylaşım görseli (Open Graph)
const room = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${C.mist}"/>
 <text x="70" y="250" font-family="Familjen Grotesk, sans-serif" font-weight="700" font-size="150" fill="${C.ink}" letter-spacing="-5">Avlu</text>
 <text x="76" y="325" font-family="Onest, sans-serif" font-size="42" fill="${C.ink}">Akıllı Klinik</text>
 <g transform="translate(590 60)"><rect width="540" height="510" fill="${C.ink}"/>${room(8, 8, 258, 118, C.paper)}${room(274, 8, 258, 118, C.sun)}${room(8, 134, 125, 118, C.sun)}${room(141, 134, 258, 244, C.leaf)}${room(407, 134, 125, 118, C.paper)}${room(8, 260, 125, 118, C.paper)}${room(407, 260, 125, 118, C.sun)}${room(8, 386, 258, 116, C.sun)}${room(274, 386, 258, 116, C.paper)}<circle cx="230" cy="230" r="48" fill="${C.green}"/><circle cx="318" cy="306" r="32" fill="${C.dark}"/></g></svg>`)).png({ palette: true }).toFile(`${out}/og.png`);
console.log('görseller hazır');
