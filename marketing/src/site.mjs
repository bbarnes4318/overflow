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

export const PRODUCTS = [
  { key: 'live-floor', name: 'Live Floor', does: 'Phones, routing and every agent, live', pitch: 'Every paid call reaches someone licensed to take it.' },
  { key: 'closing-room', name: 'Closing Room', does: 'Script, quote and application on the call', pitch: 'The agent works the customer, not five browser tabs.' },
  { key: 'proving-ground', name: 'Proving Ground', does: 'Call grading, AI coaching and practice', pitch: 'Coaching that has to show up on real calls.' },
  { key: 'callback-recovery', name: 'Callback Recovery', does: 'Missed calls, follow-up and AI voice', pitch: 'A second chance at business you already paid for.' },
  { key: 'net-return', name: 'Net Return', does: 'Spend, applications, premium and commission', pitch: 'What you spent, what it wrote, what you were paid.' },
  { key: 'call-network', name: 'Call Network', does: 'Vendors, campaigns, buyers and payouts', pitch: 'Buy, route and resell calls on one set of rules.' },
];

export const AUDIENCES = [
  { key: 'growing', name: 'Growing agencies', does: 'Two to ten agents' },
  { key: 'established', name: 'Established agencies', does: 'A full floor and a manager or two' },
  { key: 'multi-agency', name: 'Multi-agency organizations', does: 'Downlines, branches and your own brand' },
  { key: 'contact-centers', name: 'Contact centers and call sellers', does: 'High volume, many buyers' },
];

export const DEMO = { href: '/demo', short: 'Get a demo', long: 'See it on your numbers' };
