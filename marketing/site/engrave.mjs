// Engraved linework, drawn by arithmetic the way a banknote lathe draws it.
// One petal is written out and repeated, so a seal is small enough to inline.
const f = (n) => +n.toFixed(1);
const ring = (R, a, n, lines, cls, key) => {
  const seg = (2 * Math.PI) / n, pts = [];
  for (let i = 0; i <= 14; i++) { const t = (i / 14) * seg, r = R + a * Math.cos(n * t); pts.push([f(r * Math.cos(t)), f(r * Math.sin(t))]); }
  const d = 'M' + pts.map((p) => p.join(' ')).join('L'), id = `g${R}-${n}-${lines}${key}`;
  const petals = Array.from({ length: n }, (_, k) => `<use href="#${id}" transform="rotate(${f((k * 360) / n)})"/>`).join('');
  return `<g class="${cls}"><defs><path id="${id}" d="${d}"/><g id="${id}r">${petals}</g></defs>${Array.from({ length: lines }, (_, k) => `<use href="#${id}r" transform="rotate(${((k * 360) / n / lines).toFixed(3)})"/>`).join('')}</g>`;
};
export const seal = (cls = '') => `<svg class="seal ${cls}" viewBox="-205 -205 410 410" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".55">${ring(172, 26, 30, 9, 's1', cls)}${ring(122, 24, 20, 8, 's2', cls)}${ring(78, 17, 12, 8, 's3', cls)}<circle r="203"/><circle r="199"/></svg>`;
// A strip of the same lathe work, used as the edge of a certificate.
export const band = (color, h = 14, w = 42, n = 7) => {
  const wave = (ph, a) => 'M' + Array.from({ length: 22 }, (_, i) => `${f((i / 21) * w)} ${f(h / 2 + a * Math.sin((i / 21) * 2 * Math.PI + ph))}`).join('L');
  const paths = Array.from({ length: n }, (_, k) => wave((k * 2 * Math.PI) / n, h / 2 - 1)).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${paths}" fill="none" stroke="${color}" stroke-width=".7"/></svg>`)}")`;
};
