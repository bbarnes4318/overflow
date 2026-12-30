// Facts about the site that more than one page needs: addresses, navigation
// and the product family. Names and one-line descriptions live here once, so a
// menu, a page and the footer can never call the same product two things.
export const SITE = {
  url: 'https://netenroll.com',
  name: 'NetEnroll',
  phone: '904-512-8487',
  phoneHref: 'tel:+19045128487',
  signIn: 'https://agents.netenroll.com',
  address: '2800 N 6th Street, Suite 796, Saint Augustine, FL 32084',
};

/* `at` is where the product is shown on the homepage until its own page exists. */
export const PRODUCTS = [
  { name: 'Live Floor', at: '/#live-floor', does: 'Phones, routing and every call as it happens' },
  { name: 'Closing Room', at: '/#closing-room', does: 'Script, quote and application on the call' },
  { name: 'Proving Ground', at: '/#proving-ground', does: 'Call grading, coaching and practice' },
  { name: 'Net Return', at: '/#net-return', does: 'Spend, premium and carrier commission' },
  { name: 'Callback Recovery', at: '/#callback-recovery', does: 'Missed calls and after-hours AI voice' },
  { name: 'Call Network', at: '/#call-network', does: 'Vendors, buyers, caps and payouts' },
  { name: 'Private Label', at: '/#private-label', does: 'The platform under your own brand' },
];

export const DEMO = { href: '/demo', short: 'Get a demo', long: 'Get a demo' };
