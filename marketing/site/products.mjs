// The product family. Names, addresses and one-line descriptions live here
// once, so a menu, a page and the footer never call one product two things.
export const groups = [
  { id: 'sell', label: 'Win the call', products: [
    { slug: 'live-calls', name: 'Live Calls', line: 'Inbound calls routed to a licensed agent who is ready' },
    { slug: 'producer-desk', name: 'Producer Desk', line: 'Script, quote, objections and customer record on one screen' },
    { slug: 'connect', name: 'Connect', line: 'Phones, power dialing, voicemail, texting and call menus' },
    { slug: 'quote', name: 'Quote', line: 'Final expense underwriting and pricing while they talk' },
    { slug: 'crm', name: 'Insurance CRM', line: 'Every customer, every promise to call back, one record' },
  ]},
  { id: 'performance', label: 'Keep the money', products: [
    { slug: 'policy-center', name: 'Policy Center', line: 'Each application followed until it is paid and in force' },
    { slug: 'commissions', name: 'Commissions', line: 'What carriers owe you, what they paid and what is short' },
    { slug: 'coaching', name: 'Coaching', line: 'Graded calls and the next thing each agent should fix' },
    { href: '/performance/', name: 'Performance', line: 'Cost, conversion and profit by agent, source and campaign' },
  ]},
  { id: 'grow', label: 'Grow the agency', products: [
    { slug: 'recruiting', name: 'Recruiting', line: 'Careers page, screening, interviews, offers and onboarding' },
    { slug: 'call-network', name: 'Call Network', line: 'Buy calls, sell the extra ones and see the margin' },
    { href: '/solutions/networks/', name: 'White label and downlines', line: 'Your brand, your web address, your agencies underneath' },
  ]},
];
export const products = groups.flatMap((g) => g.products).filter((p) => p.slug);
export const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));
export const hrefOf = (p) => p.href || '/products/' + p.slug + '/';
export const demoFor = (slug) => '/demo?product=' + slug;
export const solutions = [
  { slug: 'agencies', name: 'Agency owners', line: 'Run the floor, the spend and the commissions' },
  { slug: 'call-centers', name: 'Insurance call centers', line: 'Keep licensed seats on qualified calls' },
  { slug: 'networks', name: 'IMOs, FMOs and downlines', line: 'Give every agency your branded platform' },
  { slug: 'agents', name: 'Independent agents', line: 'One place to take calls, quote and follow up' },
];
