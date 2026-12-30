import { button, demoNote } from '../components/ui.mjs';
import { closing } from '../components/layout.mjs';
import { DEMO } from '../site.mjs';
import { netReturn, commissions } from '../visuals/net-return.mjs';

export default {
  path: '/net-return', title: 'Net Return | Agency spend, premium and commission | NetEnroll',
  description: 'Net Return shows what an insurance agency spent on calls, the applications and premium that came from them, and the commission carriers actually paid.',
  body: `
<section class="phead night over"><div class="wrap"><h1>Know what you kept.</h1>
  <div class="hero-row"><p class="lead">A record premium month can still lose money. Net Return follows the same business from the day you bought the call to the day the carrier paid you, and takes the chargebacks out before it tells you how you did.</p><div class="acts2">${button(DEMO.href, DEMO.long, 'gold')}</div></div></div></section>
<section class="hero-shot"><div class="wrap">${netReturn('tv')}${demoNote('Demonstration data. Choose a source to see why its calls didn’t sell.')}</div></section>
<section class="sec porc"><div class="wrap"><div class="stack"><h2>Three kinds of money. Never added together.</h2><p class="lead">A report that calls premium “revenue” will talk you into a bigger ad budget. This one keeps them apart.</p></div>
  <dl class="money"><div><dt>Spend</dt><dd>What you paid for calls and leads. It counts against the applications it produced.</dd></div><div><dt>Premium</dt><dd>What your customers will pay the carrier. It’s the carrier’s revenue, so it’s shown for scale and left out of your return.</dd></div><div class="g"><dt>Commission</dt><dd>What carriers paid you, less what they took back. This is the number your return is built on.</dd></div></dl></div></section>
<section class="sec"><div class="wrap"><div class="side-head"><h2>Carriers make mistakes. Catch them with your own records.</h2><p class="lead">Import the statement and check every line before it posts. Loading the same file twice changes nothing. Lines that don’t match a policy wait for a person.</p></div>${commissions()}${demoNote()}</div></section>
<section class="sec night"><div class="wrap two"><h2>Find out whose problem it is.</h2><div><p class="lead">When a call doesn’t sell, the recording usually says why. NetEnroll reads the transcript, gives the reason, and separates a bad lead from a badly handled one. That’s the difference between replacing a vendor and training an agent.</p>
  <ul class="ticks"><li>What each lost group of calls cost you</li><li>Lead fit, agent handling, customer decision or phone trouble</li><li>The recording and transcript behind each reading</li><li>Export any of it, or save the report and run it again</li></ul></div></div></section>
<section class="sec porc"><div class="wrap facts4"><div><h3>Splits and overrides</h3><p>Set who earns what on each policy, including managers and uplines.</p></div><div><h3>Agents see their own</h3><p>Expected, paid, pending and charged back. Never a colleague’s, and never your contract rate.</p></div><div><h3>By carrier</h3><p>What each one owes, what it paid and how often it charged back.</p></div><div><h3>By agent, vendor or campaign</h3><p>Production, cost and quality, split the way you need to see it.</p></div></div></section>
${closing({ title: 'Work out what last month really made you.', text: 'Bring your spend and one carrier statement. We’ll put them side by side.' })}`,
};
