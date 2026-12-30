import { map } from '../components/ui.mjs';
import { SITE } from '../site.mjs';
import { createRequire } from 'node:module';
const { DEMO_OPTIONS } = createRequire(import.meta.url)('../../../messaging/demo.js');

const radios = (name, legend, list) => `<fieldset><legend>${legend}</legend><div class="opts">${map(list, (o, i) => `<label><input type="radio" name="${name}" id="f-${name}-${i}" value="${o}"${i ? '' : ' required'}><span>${o}</span></label>`)}</div><p class="err" id="e-${name}" hidden></p></fieldset>`;
const text = (name, label, type, auto, hint = '') => `<div class="fld"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="${type}" autocomplete="${auto}" required aria-describedby="e-${name}">${hint}<p class="err" id="e-${name}" hidden></p></div>`;
export default {
  path: '/demo', title: 'Request a NetEnroll Demo | Your Agency, Your Goals',
  description: 'See how NetEnroll could help your insurance agency increase production, lower operating costs and improve profitability. Request a personalized platform demonstration.',
  body: `
<section class="demo"><div class="night d-left"><div class="d-in"><h1>See how NetEnroll could improve your agency’s bottom line.</h1><p class="lead">Tell us a little about your agency. We’ll focus on the areas that matter most to your business, from production and operating costs to commissions and growth.</p>
  <ol class="after"><li><b>Share your goals</b><span>Tell us where your agency is today and where you want it to go.</span></li><li><b>Arrange your demonstration</b><span>Request a time to speak with NetEnroll about your operation.</span></li><li><b>Explore the platform around your business</b><span>See the workflows most relevant to your team, costs and revenue goals.</span></li></ol>
  <p>Rather talk now? <a href="${SITE.phoneHref}">${SITE.phone}</a></p></div></div>
  <div class="d-right"><div class="d-in">
  <form id="demo-form" action="/api/demo-request" method="post" novalidate>
    <h2>About your agency</h2>
    ${radios('agents', 'How many agents sell for you?', DEMO_OPTIONS.agents)}
    ${radios('calls', 'Where do most of your calls come from?', DEMO_OPTIONS.calls)}
    ${radios('goal', 'What would make the biggest difference to your agency?', DEMO_OPTIONS.goal)}
    ${radios('when', 'When is best to reach you?', DEMO_OPTIONS.when)}
    <h2>About you</h2>
    <div class="grid2">${text('name', 'Your name', 'text', 'name')}${text('agency', 'Agency name', 'text', 'organization')}${text('email', 'Work email', 'email', 'email')}${text('phone', 'Phone', 'tel', 'tel')}</div>
    <div class="fld"><label for="f-notes">Anything we should know? <em>Optional</em></label><textarea id="f-notes" name="notes" rows="3" maxlength="2000"></textarea></div>
    <div class="trap" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
    <button class="btn plum" type="submit">Request my demo</button>
    <p class="note">By sending this you’re asking NetEnroll to call or email you about a demonstration. We don’t add you to a text list. <a href="/privacy">Privacy policy</a></p>
    <div class="fail" id="f-fail" role="alert" hidden><h3>That didn’t go through.</h3><p id="f-why"></p><p>Nothing was sent. Call <a href="${SITE.phoneHref}">${SITE.phone}</a>, or try again. Your answers are still here.</p></div>
  </form>
  <div class="done" id="f-done" tabindex="-1" hidden><h2>Your demo request has been received.</h2><p class="lead">Your request has been saved. Your reference is <b class="n" id="f-ref"></b>.</p><p>No appointment is scheduled yet. To arrange a time directly, call <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p></div>
  </div></div></section>`,
};
