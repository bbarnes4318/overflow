import { PRODUCTS } from '../site.mjs';
import { map, icon } from '../components/ui.mjs';

/* The product's frame. Its rail is the product family, so every picture also
   shows where that screen sits in the platform. The rail is scenery: it is
   hidden from assistive tech and nothing in it can be focused. */
export const app = ({ active, title, sub = '', tools = '', body, label, cls = '', brand = null }) => `
<figure class="shot ${cls}" aria-label="${label}">
  <div class="app">
    <div class="rail" aria-hidden="true">
      <div class="mark">${brand ?? '<img src="/assets/netenroll-logo-light.svg" alt="" width="237" height="50">'}</div>
      <span class="${active === 'today' ? 'on' : ''}">Today</span>
      ${map(PRODUCTS, (p) => `<span class="${p.key === active ? 'on' : ''}">${p.name}</span>`)}
      <span class="low">Customers</span><span class="low">Applications</span><span class="low">Reports</span>
    </div>
    <div class="work">
      <div class="bar"><div><p class="t">${title}</p>${sub ? `<p class="s">${sub}</p>` : ''}</div><div class="tools">${tools}</div></div>
      ${body}
    </div>
  </div>
</figure>`;

export const pick = (t) => `<span class="pick">${t}${icon('chev')}</span>`;
export const tag = (t, k = '') => `<span class="tag ${k}">${t}</span>`;
