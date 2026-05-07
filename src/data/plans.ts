import { orderUrl } from '../site.config';

export type PlanSpecRow = {
  kind: 'site' | 'storage' | 'email' | 'compute' | 'ram';
  text: string;
};

/** Four metric columns for horizontal VPS pricing rows */
export type VpsRowSpecs = {
  vcpu: string;
  memory: string;
  storage: string;
  bandwidth: string;
};

export type PlanTier = {
  id: string;
  name: string;
  priceMonthly: number;
  description: string;
  highlighted?: boolean;
  features: string[];
  href: string;
  label: string;
  /** Shared hosting cards: icon rows + checklist (reference-style pricing UI) */
  specRows?: PlanSpecRow[];
  checklist?: string[];
  promoBadge?: string;
  billingNote?: string;
  /** VPS row layout: line under plan name (e.g. KVM virtual server) */
  planSubtitle?: string;
  vpsRowSpecs?: VpsRowSpecs;
};

function cta(product: string, planId: string, label = 'Order now') {
  return { href: orderUrl(product, planId), label };
}

export const sharedPlans: PlanTier[] = [
  {
    id: 'shared-starter',
    name: 'Starter',
    priceMonthly: 2.95,
    description: 'Simple and affordable — perfect for a first site or blog.',
    features: [
      '1 website',
      '10 GB NVMe storage',
      'Unmetered bandwidth (fair use)',
      'Free SSL & daily backups',
      'LiteSpeed + cPanel',
    ],
    specRows: [
      { kind: 'site', text: 'Host 1 website' },
      { kind: 'storage', text: '10 GB NVMe storage' },
      { kind: 'email', text: 'Email & forwarders (cPanel)' },
      { kind: 'compute', text: 'LiteSpeed + shared resources' },
    ],
    checklist: ['Unmetered bandwidth (fair use)', 'Free SSL & daily backups', 'LiteSpeed + cPanel'],
    promoBadge: 'Intro offer',
    billingNote: 'Billed monthly. Renews at the standard rate on your invoice.',
    ...cta('shared', '101', 'Choose plan'),
  },
  {
    id: 'shared-pro',
    name: 'Business',
    priceMonthly: 5.95,
    description: 'Grow with more sites, storage, and support when it matters.',
    highlighted: true,
    features: [
      'Unlimited websites',
      '40 GB NVMe storage',
      'Unmetered bandwidth (fair use)',
      'Free SSL & on-demand backups',
      'Staging + priority support queue',
    ],
    specRows: [
      { kind: 'site', text: 'Host unlimited websites' },
      { kind: 'storage', text: '40 GB NVMe storage' },
      { kind: 'email', text: 'Email & forwarders (cPanel)' },
      { kind: 'compute', text: 'Staging + priority support queue' },
    ],
    checklist: ['Unmetered bandwidth (fair use)', 'Free SSL & on-demand backups', 'Business-grade performance'],
    promoBadge: 'Best value',
    billingNote: 'Billed monthly. Renews at the standard rate on your invoice.',
    ...cta('shared', '102', 'Choose plan'),
  },
  {
    id: 'shared-elite',
    name: 'Elite',
    priceMonthly: 9.95,
    description: 'For busy stores and agencies that need headroom and hardening.',
    features: [
      'Unlimited websites',
      '80 GB NVMe storage',
      'LiteSpeed LSCache + Redis (where available)',
      'Malware scan & WAF ruleset',
      'White-glove migration',
    ],
    specRows: [
      { kind: 'site', text: 'Host unlimited websites' },
      { kind: 'storage', text: '80 GB NVMe storage' },
      { kind: 'email', text: 'Email at scale (cPanel)' },
      { kind: 'compute', text: 'LSCache + Redis (where available)' },
    ],
    checklist: ['Malware scan & WAF ruleset', 'White-glove migration', 'Priority platform tuning'],
    promoBadge: 'Full stack',
    billingNote: 'Billed monthly. Renews at the standard rate on your invoice.',
    ...cta('shared', '103', 'Choose plan'),
  },
];

export const vpsPlans: PlanTier[] = [
  {
    id: 'vps-1',
    name: 'vServer 1',
    planSubtitle: 'KVM virtual server',
    priceMonthly: 7,
    description: 'Entry KVM for staging, bots, and light APIs.',
    features: ['1 vCPU', '2 GB RAM', '40 GB NVMe', '2 TB transfer', 'Full root'],
    vpsRowSpecs: {
      vcpu: '1 Core',
      memory: '2 GB',
      storage: '40 GB',
      bandwidth: '2 TB',
    },
    specRows: [
      { kind: 'compute', text: '1 vCPU' },
      { kind: 'ram', text: '2 GB RAM' },
      { kind: 'storage', text: '40 GB NVMe' },
      { kind: 'site', text: '2 TB monthly transfer' },
    ],
    billingNote: 'Billed monthly, renews at same price.',
    ...cta('vps', '201', 'Order now'),
  },
  {
    id: 'vps-2',
    name: 'vServer 2',
    planSubtitle: 'KVM virtual server',
    priceMonthly: 11,
    description: 'Balanced for small production apps and databases.',
    features: ['2 vCPU', '4 GB RAM', '80 GB NVMe', '6 TB transfer', 'Full root'],
    vpsRowSpecs: {
      vcpu: '2 Core',
      memory: '4 GB',
      storage: '80 GB',
      bandwidth: '6 TB',
    },
    specRows: [
      { kind: 'compute', text: '2 vCPU' },
      { kind: 'ram', text: '4 GB RAM' },
      { kind: 'storage', text: '80 GB NVMe' },
      { kind: 'site', text: '6 TB monthly transfer' },
    ],
    billingNote: 'Billed monthly, renews at same price.',
    ...cta('vps', '202', 'Order now'),
  },
  {
    id: 'vps-3',
    name: 'vServer 3',
    planSubtitle: 'KVM virtual server',
    priceMonthly: 15,
    highlighted: true,
    description: 'Popular mix of cores, RAM, and transfer for busy sites.',
    features: ['4 vCPU', '6 GB RAM', '100 GB NVMe', '30 TB transfer', 'Full root'],
    vpsRowSpecs: {
      vcpu: '4 Core',
      memory: '6 GB',
      storage: '100 GB',
      bandwidth: '30 TB',
    },
    specRows: [
      { kind: 'compute', text: '4 vCPU' },
      { kind: 'ram', text: '6 GB RAM' },
      { kind: 'storage', text: '100 GB NVMe' },
      { kind: 'site', text: '30 TB monthly transfer' },
    ],
    billingNote: 'Billed monthly, renews at same price.',
    ...cta('vps', '203', 'Order now'),
  },
  {
    id: 'vps-4',
    name: 'vServer 4',
    planSubtitle: 'KVM virtual server',
    priceMonthly: 29,
    description: 'More CPU and disk for multi-service nodes and larger DBs.',
    features: ['6 vCPU', '12 GB RAM', '200 GB NVMe', '20 TB transfer', 'Full root'],
    vpsRowSpecs: {
      vcpu: '6 Core',
      memory: '12 GB',
      storage: '200 GB',
      bandwidth: '20 TB',
    },
    specRows: [
      { kind: 'compute', text: '6 vCPU' },
      { kind: 'ram', text: '12 GB RAM' },
      { kind: 'storage', text: '200 GB NVMe' },
      { kind: 'site', text: '20 TB monthly transfer' },
    ],
    billingNote: 'Billed monthly, renews at same price.',
    ...cta('vps', '204', 'Order now'),
  },
  {
    id: 'vps-5',
    name: 'vServer 5',
    planSubtitle: 'KVM virtual server',
    priceMonthly: 49,
    description: 'Maximum headroom for heavy traffic and data-heavy workloads.',
    features: ['8 vCPU', '24 GB RAM', '400 GB NVMe', '40 TB transfer', 'Full root'],
    vpsRowSpecs: {
      vcpu: '8 Core',
      memory: '24 GB',
      storage: '400 GB',
      bandwidth: '40 TB',
    },
    specRows: [
      { kind: 'compute', text: '8 vCPU' },
      { kind: 'ram', text: '24 GB RAM' },
      { kind: 'storage', text: '400 GB NVMe' },
      { kind: 'site', text: '40 TB monthly transfer' },
    ],
    billingNote: 'Billed monthly, renews at same price.',
    ...cta('vps', '205', 'Order now'),
  },
];

export const resellerPlans: PlanTier[] = [
  {
    id: 'reseller-25',
    name: 'Reseller 25',
    priceMonthly: 19.95,
    description: 'Launch your hosting brand with room for your first clients.',
    features: [
      '25 cPanel accounts',
      '100 GB NVMe (pooled)',
      'WHM + private nameservers',
      'Free SSL for every site',
    ],
    specRows: [
      { kind: 'site', text: 'Up to 25 cPanel accounts' },
      { kind: 'storage', text: '100 GB NVMe (pooled)' },
      { kind: 'compute', text: 'WHM + private nameservers' },
      { kind: 'email', text: 'Free SSL for every site' },
    ],
    checklist: ['Per-account JetBackup restores', 'Fair-use bandwidth & storage policy'],
    promoBadge: 'Partner starter',
    billingNote: 'Billed monthly. Renews at the standard rate on your invoice.',
    ...cta('reseller', '301', 'Choose plan'),
  },
  {
    id: 'reseller-50',
    name: 'Reseller 50',
    priceMonthly: 34.95,
    description: 'Scale MRR with more accounts and automation-friendly DNS.',
    highlighted: true,
    features: [
      '50 cPanel accounts',
      '200 GB NVMe (pooled)',
      'WHMCS-ready DNS templates',
      'Priority migration assistance',
    ],
    specRows: [
      { kind: 'site', text: 'Up to 50 cPanel accounts' },
      { kind: 'storage', text: '200 GB NVMe (pooled)' },
      { kind: 'compute', text: 'WHM + private nameservers' },
      { kind: 'email', text: 'Free SSL for every site' },
    ],
    checklist: ['WHMCS-ready DNS templates', 'Priority migration assistance', 'White-label cPanel experience'],
    promoBadge: 'Best for agencies',
    billingNote: 'Billed monthly. Renews at the standard rate on your invoice.',
    ...cta('reseller', '302', 'Choose plan'),
  },
  {
    id: 'reseller-100',
    name: 'Reseller 100',
    priceMonthly: 59.95,
    description: 'Maximum density for established hosts and busy MSPs.',
    features: [
      '100 cPanel accounts',
      '400 GB NVMe (pooled)',
      'Dedicated IP add-on available',
      'Account manager (annual plans)',
    ],
    specRows: [
      { kind: 'site', text: 'Up to 100 cPanel accounts' },
      { kind: 'storage', text: '400 GB NVMe (pooled)' },
      { kind: 'compute', text: 'WHM + private nameservers' },
      { kind: 'email', text: 'Free SSL for every site' },
    ],
    checklist: ['Dedicated IP add-ons available', 'Account manager on annual plans', 'Premium partner escalation'],
    promoBadge: 'Maximum scale',
    billingNote: 'Billed monthly. Renews at the standard rate on your invoice.',
    ...cta('reseller', '303', 'Choose plan'),
  },
];
