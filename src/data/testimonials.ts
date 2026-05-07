export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'Migration was painless and our WooCommerce store loads noticeably faster on LiteSpeed. Support answers in minutes, not hours.',
    name: 'Amelia Chen',
    role: 'E-commerce lead, Northwind Goods',
  },
  {
    quote:
      'We moved 40 client sites from a legacy host. The team staged everything over a weekend with zero surprise invoices.',
    name: 'Jordan Malik',
    role: 'Founder, Pixel Harbor Agency',
  },
  {
    quote:
      'VPS latency to our EU users dropped after switching regions in the client area. Root access plus snapshots keeps our devs happy.',
    name: 'Samira Okafor',
    role: 'CTO, Ledgerly Analytics',
  },
];
