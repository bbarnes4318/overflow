// Facts more than one page needs. An address, a name or a link is written here
// once, so the menu, the pages and the footer cannot disagree.
export const SITE = {
  url: 'https://netenroll.com',
  phone: '904-512-8487',
  phoneHref: 'tel:+19045128487',
  signIn: 'https://agents.netenroll.com/',
  create: 'https://agents.netenroll.com/login?mode=create',
  address: '2800 N 6th Street, Suite 796, Saint Augustine, FL 32084',
};

export const PRODUCTS = [
  { name: 'The Handshake', href: '/handshake/', does: 'AI qualifies the caller and introduces your agent' },
  { name: 'Agent Assist', href: '/agent-assist/', does: 'The form fills in and answers appear during the call' },
  { name: 'Quoting', href: '/quoting/', does: 'Carriers and prices that match the caller’s health' },
  { name: 'Call Quality', href: '/call-quality/', does: 'Find the calls your publishers should refund' },
  { name: 'Coaching', href: '/coaching/', does: 'Agents practice and get coached by Morgan' },
  { name: 'Insurance calls', href: '/insurance-calls', does: 'Final Expense callers from television ads' },
];
export const SOLUTIONS = [
  { name: 'Agency owners', href: '/solutions/agencies/', does: 'More sales from the calls you already buy' },
  { name: 'Licensed agents', href: '/solutions/agents/', does: 'Calls, quotes and follow-up on one screen' },
  { name: 'Call centers', href: '/solutions/call-centers/', does: 'Every seat, queue and campaign in view' },
  { name: 'IMOs and FMOs', href: '/solutions/networks/', does: 'Your brand for every agency under you' },
];
export const SERVICES = [
  { name: 'Agent recruiting', href: '/aca-agent-recruiting', does: 'Hire licensed insurance agents' },
  { name: 'State license value', href: '/licensing-value', does: 'See which state licenses are worth buying' },
  { name: 'Agency planner', href: '/agency-planner', does: 'Plan profit and what your agency could sell for' },
  { name: 'A2P registration', href: '/a2p-registration', does: 'Register your business texting' },
];
export const LEGAL = [
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'TCPA and compliance', href: '/tcpa-compliance' },
];
// Addresses the previous sites published. Each one still lands somewhere useful.
export const MOVED = {
  '/performance/': '/call-quality/',
  '/inbound-calls/': '/insurance-calls',
  '/ctv-preview': '/insurance-calls',
  '/products/live-calls/': '/insurance-calls',
  '/products/producer-desk/': '/agent-assist/',
  '/products/crm/': '/platform/#customers',
  '/products/connect/': '/platform/#phones',
  '/products/quote/': '/quoting/',
  '/products/policy-center/': '/platform/#applications',
};
