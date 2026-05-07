export type FAQItem = { question: string; answer: string };

export const sharedFaqs: FAQItem[] = [
  {
    question: 'What is shared web hosting?',
    answer:
      'Shared hosting means your website runs on enterprise-grade hardware alongside other customers, with fair resource sharing that keeps costs low. It is the sweet spot for new sites, blogs, portfolios, and small businesses that want professional email, SSL, and backups without managing a server. When you need more isolation or power, you can move up to a higher shared tier or VPS.',
  },
  {
    question: 'What control panel does Hostomy include?',
    answer:
      'Plans ship with cPanel — the industry-standard panel teams already know. From one dashboard you can manage files, databases, email, domains, SSL, and backups. We pair it with LiteSpeed and JetBackup so performance and restores stay simple, not a science project.',
  },
  {
    question: 'Can I move my existing website to Hostomy?',
    answer:
      'Yes. We offer free migration for qualifying cPanel-to-cPanel moves: our team coordinates DNS, mail, and SSL so cutover is predictable. Custom stacks or unusual apps may need a quick review first — we will tell you upfront if anything is out of scope.',
  },
  {
    question: 'Is a free SSL certificate included?',
    answer:
      'Every site on shared hosting gets free SSL (Let’s Encrypt / AutoSSL style provisioning). HTTPS protects visitors, helps SEO signals, and works with modern browsers without warnings. Higher tiers may add options like staging or on-demand backups alongside SSL.',
  },
  {
    question: 'How do you keep my site secure on a shared server?',
    answer:
      'Security is layered, not a single checkbox. Account isolation (CloudLinux-style tenancy) limits blast radius if one site misbehaves. Imunify360 adds malware scanning, WAF-style protection, and proactive hardening. Edge DDoS mitigation helps keep you online during junk traffic spikes. Daily JetBackup snapshots mean you can roll back files or databases without panic. Exact stack details may vary by node — your welcome docs spell out what is active on your account.',
  },
  {
    question: 'What does “unmetered bandwidth” mean?',
    answer:
      'We do not bill by the gigabyte for normal website traffic. Use cases like file dumps, streaming mirrors, or sustained abusive egress may hit fair-use limits in our Acceptable Use Policy and need a different product. If you are unsure, ask us before you launch a heavy campaign.',
  },
  {
    question: 'What if my website outgrows its shared plan?',
    answer:
      'That is a good problem. Upgrade to a larger shared tier for more sites, storage, or priority support. If you need dedicated resources or root access, VPS is the next step — we help plan the move so downtime and DNS surprises stay minimal.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'Real humans answer live chat and tickets around the clock. You get engineers who understand cPanel, DNS, SSL, and WordPress — not copy-paste macros. Response targets depend on plan tier, but we aim to unblock you quickly when production is on the line.',
  },
];

export const vpsFaqs: FAQItem[] = [
  {
    question: 'What is a VPS and when should I use one?',
    answer:
      'A VPS is a virtual machine with dedicated CPU, RAM, and disk slices on shared hardware — you get root access without renting a full physical server. Choose VPS when you need custom software, isolated workloads, heavier databases, or traffic that outgrew shared hosting but does not yet need bare metal.',
  },
  {
    question: 'Are Hostomy VPS plans managed or unmanaged?',
    answer:
      'By default plans are unmanaged: you control the OS, packages, and security updates with full root. Managed patching, monitoring, or hands-on help may be available at checkout in select regions — read the product page for your location before you order.',
  },
  {
    question: 'Which operating systems can I install?',
    answer:
      'We typically offer AlmaLinux, Rocky Linux, and Ubuntu LTS images ready to deploy. Other images or bring-your-own ISO policies depend on the datacenter — pick your region first, then confirm image availability in the client area.',
  },
  {
    question: 'Do I get full root and SSH access?',
    answer:
      'Yes. You SSH in as root (or with sudo) and run the stack you want — Docker, panels, or plain systemd services. With freedom comes responsibility: keep the box patched and backed up unless you add a management bundle.',
  },
  {
    question: 'Can I upgrade CPU, RAM, or disk later?',
    answer:
      'In most regions you can resize the instance from the client area with only brief disruption. Moving to a larger plan is easier than migrating to a new provider — plan a maintenance window for database-heavy nodes.',
  },
  {
    question: 'How does billing and bandwidth work?',
    answer:
      'Prices are quoted monthly for easy comparison; your invoice may show hourly equivalents depending on product setup. Transfer allowances are listed per plan (e.g. 2 TB, 4 TB). If you consistently exceed sustainable use, we will point you to a higher tier or dedicated option.',
  },
  {
    question: 'Do you offer backups or snapshots?',
    answer:
      'Snapshot and backup options vary by platform generation. Use on-demand snapshots before major upgrades, and keep off-site copies for anything mission-critical — no backup is complete until you have tested a restore.',
  },
  {
    question: 'How is a VPS different from shared or reseller hosting?',
    answer:
      'Shared and reseller hosting bundle cPanel and shared tenancy. A VPS gives you an isolated OS instance — ideal when you need kernel modules, custom ports, or guaranteed resources. Reseller is for selling many small accounts; VPS is for fewer, heavier workloads.',
  },
];

export const resellerFaqs: FAQItem[] = [
  {
    question: 'What is reseller hosting?',
    answer:
      'Reseller hosting lets you sell cPanel accounts under your brand while we run the hardware, network, and platform. You get WHM to create packages, allocate disk, and manage clients — ideal for agencies, freelancers, and small hosts who want recurring revenue without building a datacenter.',
  },
  {
    question: 'How is reseller hosting different from normal shared hosting?',
    answer:
      'Shared hosting is one account for your own sites. Reseller is many isolated cPanel accounts for your customers, with WHM-level control, pooled storage across your fleet, and tools tuned for partners (templates, DNS patterns, migration queues). You set retail pricing; we handle the metal.',
  },
  {
    question: 'Can I white-label the experience for my clients?',
    answer:
      'Yes. Private nameservers, branded cPanel touches, and your own support front line are the norm. You integrate billing (WHMCS, Blesta, or your stack) — we stay invisible to your end users unless you want co-branded escalation.',
  },
  {
    question: 'How do website migrations work for my clients?',
    answer:
      'We support partner migration windows: batch cPanel-to-cPanel moves, DNS cutover checklists, and SSL validation. Higher tiers include priority migration assistance. Give us a manifest of accounts and timelines — we coordinate instead of leaving you to guess.',
  },
  {
    question: 'Is SSL included for every site I host?',
    answer:
      'Free SSL is included for sites on your reseller accounts the same way as direct shared customers — AutoSSL-style coverage per hostname. Wildcard or specialty certs may need manual steps; ask if you have an unusual SAN layout.',
  },
  {
    question: 'What are account limits and what happens if I exceed them?',
    answer:
      'Each tier caps how many cPanel users you may create (25, 50, 100, etc.). Storage is pooled NVMe with a fair-use policy spelled out at signup. If you approach limits, we notify you early so you can upgrade or rebalance — surprise invoices are not the model.',
  },
  {
    question: 'Are backups included for reseller accounts?',
    answer:
      'JetBackup-powered snapshots run per cPanel account. Your clients can self-restore from cPanel; you retain WHM oversight. Retention and frequency follow the plan you are on — check onboarding docs for the exact window.',
  },
  {
    question: 'What support do reseller partners receive?',
    answer:
      'You get platform-aware help: WHM, DNS templates, package limits, and escalation when a node-level issue appears. We expect you to handle tier-1 for your customers; we back you on infrastructure, security events, and migration complexity.',
  },
  {
    question: 'Can I upgrade my reseller tier later?',
    answer:
      'Yes. Move from 25 → 50 → 100 seats (or custom arrangements) as your book grows. Upgrades are handled through the client area or partnerships team so account mappings and billing stay clean.',
  },
];
