export interface ProjectItem {
  slug: string;
  name: string;
  category: 'AgriTech' | 'AI & Automation' | 'Web & Software' | 'Media Workflow';
  filterKey: 'agritech' | 'ai' | 'web' | 'media';
  status: string;
  shortDescription: string;
  introduction: string;
  problem: string;
  concept: string;
  building: string;
  involvement: string;
  stack: string[];
  progress: string[];
  challenges: string[];
  futureDirection: string;
  externalUrl?: string;
  externalLabel?: string;
  githubUrl?: string;
  accentLabel: string;
}

export const projects: ProjectItem[] = [
  {
    slug: 'farm-family',
    name: 'Farm Family',
    category: 'AgriTech',
    filterKey: 'agritech',
    status: 'Active Development',
    shortDescription:
      'Independent farming management platform helping farming families track field expenses, inputs, and seasonal profits.',
    introduction:
      'Farm Family is an independent agritech product built separately from my personal brand. Its mission is simple: help farming families manage agricultural activities and financial records with clarity.',
    problem:
      'Smallholder farming families frequently pay for seeds, fertilizer, irrigation, and labor across multiple weeks before selling a harvest. Without a simple, offline-friendly ledger, calculating true seasonal profit becomes guesswork.',
    concept:
      'A mobile-first, field-by-field record-keeping platform built around first-principles farm economics: Sales minus Expenses equals Profit.',
    building:
      'Offline-friendly Android app and lightweight web companion with multi-language readiness (Nepali, Hindi, English), clear visual cues, and low data usage.',
    involvement: 'Founder, product design, system architecture, and full-stack/mobile engineering.',
    stack: ['Android', 'Kotlin', 'Supabase', 'PostgreSQL', 'Cloudflare Workers'],
    progress: [
      'Phase 1 completed: core data architecture and public product foundation.',
      'Phase 2 active: Android application development, offline-first entry, and guided UI.',
      'Phase 3 planned: regional pilot onboarding and seasonal reporting insights.',
    ],
    challenges: [
      'Designing fast data entry for real field conditions and intermittent mobile connectivity.',
      'Balancing simplicity for first-time smartphone users with accurate field-level expense tracking.',
    ],
    futureDirection:
      'Regional pilot testing with farming families in Nepal, seasonal insight summaries, and cooperative-ready tools.',
    accentLabel: 'Separate Product Brand',
  },
  {
    slug: 'ai-content-pipeline',
    name: 'AI Content & Workflow Engine',
    category: 'AI & Automation',
    filterKey: 'ai',
    status: 'Active Experiment',
    shortDescription:
      'Modular n8n and LLM automation workflows that convert raw notes and ideas into structured drafts and research briefs.',
    introduction:
      'An internal automation system designed to reduce repetitive formatting and research overhead while keeping human editorial judgment in control.',
    problem:
      'Building products while consistently publishing videos and notes creates a bottleneck around structuring raw ideas into clean, reusable formats.',
    concept:
      'Capture rough thoughts once, run them through structured LLM transformation stages inside n8n, and review finished drafts before publishing.',
    building:
      'Automated webhook triggers, prompt pipelines using OpenAI and Gemini APIs, and structured storage in Supabase.',
    involvement: 'Workflow design, prompt engineering, and API integration.',
    stack: ['n8n', 'OpenAI API', 'Gemini API', 'Supabase', 'Webhooks'],
    progress: [
      'Core draft-structuring workflow operational for internal experiments.',
      'Refining evaluation steps so outputs retain authentic personal voice.',
    ],
    challenges: [
      'Preventing generic AI phrasing and keeping outputs grounded in real observations.',
      'Designing clear human-in-the-loop review gates rather than blindly auto-publishing.',
    ],
    futureDirection:
      'Adapting repeatable automation blueprints for founders and small teams needing reliable content or operations workflows.',
    accentLabel: 'Internal Tooling',
  },
  {
    slug: 'personal-founder-hub',
    name: 'Faauzan Ahmad Shah — Digital Hub',
    category: 'Web & Software',
    filterKey: 'web',
    status: 'In Production',
    shortDescription:
      'This central personal identity platform connecting software projects, Build in Public logs, notes, and Figuring Out media.',
    introduction:
      'A long-term, maintainable digital home engineered to unify my personal identity without merging Farm Family or Figuring Out into a single brand.',
    problem:
      'Work spread across YouTube, Instagram, and GitHub makes it difficult for collaborators, peers, and search engines to see the full picture.',
    concept:
      'Fast, mobile-first architecture with structured content collections, semantic HTML, Schema.org Person data, and easy future expansion.',
    building:
      'Astro + Tailwind CSS static-first frontend implementing the approved dark-and-orange Figma design system.',
    involvement: 'Architecture, frontend implementation, and technical SEO setup.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript', 'JSON-LD', 'RSS'],
    progress: [
      'Implemented Figma-aligned visual system across desktop and mobile.',
      'Structured routes for projects, media, Build in Public, notes, and contact.',
    ],
    challenges: [
      'Maintaining distinct brand boundaries for Farm Family and Figuring Out inside one coherent site.',
      'Keeping the site fast and lightweight while supporting rich media embeds.',
    ],
    futureDirection:
      'Connect verified final domain, server-side YouTube Data API caching, and production contact form handling.',
    accentLabel: 'Personal Identity',
  },
  {
    slug: 'media-production-system',
    name: 'Figuring Out Media Workflow',
    category: 'Media Workflow',
    filterKey: 'media',
    status: 'Ongoing',
    shortDescription:
      'Structured research, scripting, and distribution workflow supporting the Faauzan Shah | Figuring Out creator brand.',
    introduction:
      'A lightweight operating system for researching topics across technology, entrepreneurship, business, and psychology.',
    problem:
      'Unstructured topic research leads to inconsistent publishing and scattered notes across tools.',
    concept:
      'One source-of-truth note pipeline from initial curiosity to outline, video script, and follow-up written reflection.',
    building:
      'Reusable templates for topic breakdowns, script hooks, and cross-platform publishing checklists.',
    involvement: 'Creator, researcher, writer, and workflow designer.',
    stack: ['Markdown', 'Video Production', 'Research Systems', 'YouTube'],
    progress: [
      'Established consistent topic pillars spanning technology, business, and learning.',
      'Connecting media entries directly to the /media hub.',
    ],
    challenges: [
      'Balancing deep technical building time with consistent creative output.',
    ],
    futureDirection:
      'Integrate official YouTube Data API sync on /media so uploads stay up to date automatically.',
    accentLabel: 'Creator Workflow',
  },
];

export const filterCategories = [
  { key: 'all', label: 'All' },
  { key: 'agritech', label: 'AgriTech' },
  { key: 'ai', label: 'AI & Automation' },
  { key: 'web', label: 'Web & Software' },
  { key: 'media', label: 'Media Workflow' },
] as const;
