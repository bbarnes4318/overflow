import { map } from '../components/ui.mjs';
import { SITE } from '../site.mjs';
import { createRequire } from 'node:module';
const { DEMO_OPTIONS } = createRequire(import.meta.url)('../../../messaging/demo.js');

const radios = (name, legend, list) => `<fieldset><legend>${legend}</legend><div class="opts">${map(list, (o, i) => `<label><input type="radio" name="${name}" id="f-${name}-${i}" value="${o}"${i ? '' : ' required'}><span>${o}</span></label>`)}</div><p class="err" id="e-${name}" hidden></p></fieldset>`;
const text = (name, label, type, auto, hint = '') => `<div class="fld"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="${type}" autocomplete="${auto}" required aria-describedby="e-${name}">${hint}<p class="err" id="e-${name}" hidden></p></div>`;
export default {
  path: '/demo', title: 'Get a NetEnroll demo built around your agency',
  description: 'Tell NetEnroll how many agents you have, where your calls come from and what you want to fix. The demonstration is set up around your answers.',
  body: `
<section class="demo"><div class="night d-left"><div class="d-in"><h1>See it set up around your agency.</h1><p class="lead">Four quick choices tell us which part of the platform to open first. Bring last month’s spend and application count if you have them.</p>
  <ol class="after"><li><b>You send this</b><span>It goes to a person at NetEnroll.</span></li><li><b>We contact you to agree a time</b><span>Nothing is on the calendar until you’ve said yes to it.</span></li><li><b>You see your agency’s version</b><span>Your floor size, your sources, your biggest leak first.</span></li></ol>
  <p>Rather talk now? <a href="${SITE.phoneHref}">${SITE.phone}</a></p></div></div>
  <div class="d-right"><div class="d-in">
  <form id="demo-form" action="/api/demo-request" method="post" novalidate>
    <h2>About your agency</h2>
    ${radios('agents', 'How many agents sell for you?', DEMO_OPTIONS.agents)}
    ${radios('calls', 'Where do most of your calls come from?', DEMO_OPTIONS.calls)}
    ${radios('goal', 'What would you fix first?', DEMO_OPTIONS.goal)}
    ${radios('when', 'When is best to reach you?', DEMO_OPTIONS.when)}
    <h2>About you</h2>
    <div class="grid2">${text('name', 'Your name', 'text', 'name')}${text('agency', 'Agency name', 'text', 'organization')}${text('email', 'Work email', 'email', 'email')}${text('phone', 'Phone', 'tel', 'tel')}</div>
    <div class="fld"><label for="f-notes">Anything we should know? <em>Optional</em></label><textarea id="f-notes" name="notes" rows="3" maxlength="2000"></textarea></div>
    <div class="trap" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
    <button class="btn plum" type="submit">Request my demo</button>
    <p class="note">By sending this you’re asking NetEnroll to call or email you about a demonstration. We don’t add you to a text list. <a href="/privacy">Privacy policy</a></p>
    <div class="fail" id="f-fail" role="alert" hidden><h3>That didn’t go through.</h3><p id="f-why"></p><p>Nothing was sent. Call <a href="${SITE.phoneHref}">${SITE.phone}</a>, or try again. Your answers are still here.</p></div>
  </form>
  <div class="done" id="f-done" tabindex="-1" hidden><h2>We have your request.</h2><p class="lead">Someone from NetEnroll will contact you to agree a time. Your reference is <b class="n" id="f-ref"></b>.</p><p>No time is set yet. If it’s urgent, call <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p></div>
  </div></div></section>`,
};
