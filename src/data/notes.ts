export interface NoteArticle {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  category: string;
  readTime: string;
  description: string;
  content: string[];
}

export const notes: NoteArticle[] = [
  {
    slug: 'offline-first-software-nepal',
    title: 'Designing Offline-First Software for Real Field Conditions',
    date: 'DEC 2026',
    isoDate: '2026-12-12',
    category: 'Product Development',
    readTime: '4 min read',
    description:
      'Why building Farm Family required rethinking sync, low-bandwidth payloads, and clear visual input for patchy connectivity.',
    content: [
      'Most software assumes fast Wi-Fi, modern flagship phones, and uninterrupted attention. Out in the field, none of those assumptions hold up.',
      'When designing Farm Family, the first constraint was clear: logging fertilizer or labor expenses cannot wait for a spinning loader. Every core action has to succeed immediately on the device, store locally, and reconcile quietly whenever a signal returns.',
      'Offline-first is not just a caching trick — it changes your product architecture from the database upward. Records need client-generated IDs, clear sync timestamps, and compact payloads that respect mobile data.',
      'Equally important is the interface itself. Fewer fields, clear visual cues, and multi-language readiness make the difference between an app that is opened once and a tool that becomes part of every season.',
    ],
  },
  {
    slug: 'first-principles-business-math',
    title: 'First-Principles Business Math: Sales Minus Expenses Equals Profit',
    date: 'NOV 2026',
    isoDate: '2026-11-05',
    category: 'Business',
    readTime: '4 min read',
    description:
      'Whether you are running a software product or managing a seasonal harvest, every sustainable venture comes down to clear unit economics.',
    content: [
      'It is easy to get distracted by vanity metrics — downloads, views, or impressions. At the end of a season or quarter, only one equation decides whether you can keep building: Sales minus Expenses equals Profit.',
      'For smallholder farming families, expenses are scattered across seeds, fertilizer, irrigation, and labor, often paid weeks before a harvest is sold. Without a simple ledger, profit becomes a guess.',
      'The same principle applies to builders and founders. Track your real costs, keep overhead low, and focus on solving measurable problems.',
    ],
  },
  {
    slug: 'why-building-in-public-works',
    title: 'Why Building in Public Beats Waiting for Perfection',
    date: 'OCT 2026',
    isoDate: '2026-10-18',
    category: 'Learning',
    readTime: '3 min read',
    description:
      'Sharing genuine progress, real challenges, and honest lessons builds trust faster than polishing in isolation.',
    content: [
      'Waiting until everything is finished before sharing your work feels safe, yet it delays the only thing that actually improves a product: feedback from real people.',
      'Sharing what I am building before it is polished opens conversations with peers, users, and collaborators I would not have met otherwise.',
      'Build the smallest honest version, write down what broke, improve it, and repeat.',
    ],
  },
];
