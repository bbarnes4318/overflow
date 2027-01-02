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

// The product family, in the order an agency meets it.
export const GROUPS = [
  { id: 'acquire', name: 'Get callers', products: [
    { slug: 'live-calls', name: 'Live Calls', href: '/insurance-calls', does: 'Final Expense callers from television ads' },
    { slug: 'handshake', name: 'The Handshake', href: '/handshake/', does: 'AI qualifies the caller and introduces your agent' },
    { slug: 'call-quality', name: 'Call Quality', href: '/call-quality/', does: 'Get your money back on bad calls from publishers' }] },
  { id: 'sell', name: 'Make the sale', products: [
    { slug: 'producer-desk', name: 'Producer Desk', does: 'Script, customer and next step on one screen' },
    { slug: 'agent-assist', name: 'Agent Assist', href: '/agent-assist/', does: 'The form fills in and answers appear during the call' },
    { slug: 'crm', name: 'Insurance CRM', does: 'Every customer, and who to call today' },
    { slug: 'connect', name: 'Connect', does: 'Phones, dialer, routing and texting' }] },
  { id: 'write', name: 'Write the policy', products: [
    { slug: 'quote', name: 'Quote', does: 'Final expense plans that fit the customer’s health' },
    { slug: 'policy-center', name: 'Policy Center', does: 'Every application, followed until it pays' }] },
  { id: 'manage', name: 'Run the agency', products: [
    { slug: 'command', name: 'Command', does: 'Your whole sales team, as it happens' },
    { slug: 'coach', name: 'Coach', does: 'Every call graded, every agent coached' },
    { slug: 'production', name: 'Production', does: 'What each application really cost you' },
    { slug: 'commissions', name: 'Commissions', does: 'What carriers owe you and what they paid' }] },
  { id: 'grow', name: 'Grow past one office', products: [
    { slug: 'downline', name: 'Downline', does: 'Agencies under you, each in its own space' },
    { slug: 'call-network', name: 'Call Network', does: 'Buy, route and resell calls with the margin in view' },
    { slug: 'partner-sales', name: 'Partner Sales', does: 'Your business deals, from first call to signature' },
    { slug: 'recruit', name: 'Recruit', does: 'Hire agents and get them to their first call' },
    { slug: 'studio', name: 'Studio', does: 'Your brand, and screens built from a sentence' }] },
].map((g) => ({ ...g, products: g.products.map((p) => ({ href: `/products/${p.slug}/`, ...p })) }));
export const PRODUCTS = GROUPS.flatMap((g) => g.products);
export const product = (slug) => PRODUCTS.find((p) => p.slug === slug);

export const SOLUTIONS = [
  { name: 'Agency owners', href: '/solutions/agencies/', does: 'Know what every call earned' },
  { name: 'Independent agents', href: '/solutions/agents/', does: 'Sell more, type less' },
  { name: 'Insurance call centers', href: '/solutions/call-centers/', does: 'Every seat on the right call' },
  { name: 'IMOs, FMOs and networks', href: '/solutions/networks/', does: 'One platform under your name' },
];
export const SERVICES = [
  { name: 'ACA agent recruiting', href: '/aca-agent-recruiting', does: 'We find licensed agents for you' },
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
  '/quoting/': '/products/quote/',
  '/coaching/': '/products/coach/',
  '/performance/': '/products/production/',
  '/inbound-calls/': '/insurance-calls',
  '/ctv-preview': '/insurance-calls',
  '/products/live-calls/': '/insurance-calls',
};
