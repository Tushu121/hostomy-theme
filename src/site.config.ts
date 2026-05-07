export const site = {
  name: 'Hostomy',
  tagline: 'Fast and reliable web hosting',
  description:
    'Shared, VPS, and reseller hosting with NVMe SSD, LiteSpeed, daily backups, free SSL, and 24/7 expert support.',
  url: 'https://example.com',
  locale: 'en',
  currencyNote: 'Prices shown in USD. Local taxes may apply at checkout.',
  email: 'hello@example.com',
  phone: '+1 (555) 010-2000',
  supportHours: '24/7/365 — tickets, chat, and phone',
  clientAreaUrl: 'https://billing.example.com/clientarea.php',
  knowledgeBaseUrl: 'https://docs.example.com',
  ticketUrl: 'https://billing.example.com/submitticket.php',
  statusUrl: 'https://status.example.com',
  chatUrl: 'https://chat.example.com',
  social: {
    twitter: 'https://twitter.com/example',
    facebook: 'https://facebook.com/example',
    linkedin: 'https://linkedin.com/company/example',
  },
  stats: {
    yearsExperience: '9+',
    happyClients: '3.5K+',
    domainsHosted: '50K+',
    datacenters: '7',
    trustpilotRating: '4.9 / 5',
    avgResponse: '26 minutes',
    firstTimeResolution: '82%',
    nps: '97',
  },
} as const;

export function orderUrl(product: string, planId: string): string {
  const base = 'https://billing.example.com/cart.php';
  const params = new URLSearchParams({ a: 'add', pid: planId, domain: 'register' });
  return `${base}?${params.toString()}&product=${encodeURIComponent(product)}`;
}
