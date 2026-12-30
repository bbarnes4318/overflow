export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const usd = (n, d = 0) => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const num = (n) => n.toLocaleString('en-US');
export const map = (list, fn) => list.map(fn).join('');

const PATHS = {
  arrow: '<path d="M3 8h9M8.5 4 12.5 8l-4 4"/>',
  chev: '<path d="m4 6 4 4 4-4"/>',
  phone: '<path d="M5.2 2.5 3 3.4c-.5 5.200 4.400 10.100 9.600 9.600l.9-2.200-3-1.700-1.300 1.200c-1.500-.7-2.800-2-3.500-3.500l1.200-1.300z"/>',
  in: '<path d="M12.500 3.500 4 12M4 6v6h6"/>',
  out: '<path d="M3.500 12.500 12 4M6 4h6v6"/>',
  check: '<path d="m3 8.500 3.200 3L13 4.500"/>',
  x: '<path d="m4 4 8 8M12 4l-8 8"/>',
  play: '<path d="M5 3.500v9l7.500-4.500z" fill="currentColor" stroke="none"/>',
  ear: '<path d="M3 9a5 5 0 0 1 10 0M3 9v2.500h2V9zM13 9v2.500h-2V9z"/>',
  mic: '<path d="M8 2.500a2 2 0 0 0-2 2v3a2 2 0 0 0 4 0v-3a2 2 0 0 0-2-2zM4 7.500a4 4 0 0 0 8 0M8 11.500v2"/>',
  join: '<path d="M5.500 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM2 13c0-2 1.500-3.500 3.500-3.500S9 11 9 13M12 6v5M9.500 8.500h5"/>',
  doc: '<path d="M4 2.500h5l3 3v8H4zM9 2.500v3h3"/>',
  warn: '<path d="M8 3 2.500 13h11zM8 7v2.500M8 11.300v.1"/>',
  moon: '<path d="M12.500 9.500A5 5 0 0 1 6.500 3.500a5 5 0 1 0 6 6z"/>',
};
export const icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 16 16" aria-hidden="true">${PATHS[name]}</svg>`;

export const button = (href, label, kind = '') => `<a class="btn ${kind}" href="${href}">${label}</a>`;
export const more = (href, label) => `<a class="more" href="${href}">${label}${icon('arrow')}</a>`;

/* Every product picture carries this line once. Nothing shown is a customer. */
export const demoNote = (text = 'Demonstration data. Names, companies and figures are made up.') => `<p class="note">${text}</p>`;

export const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');
