export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  project: string;
  projectSlug?: string;
  summary: string;
  workedOn: string[];
  learned: string[];
  challenges: string[];
  progress: string;
  nextSteps: string[];
}

export const journalEntries: JournalEntry[] = [
  {
    slug: 'offline-first-architecture-farm-family',
    title: 'Designing Offline-First Field Entry for Farm Family',
    date: 'DEC 2026',
    isoDate: '2026-12-18',
    project: 'Farm Family',
    projectSlug: 'farm-family',
    summary:
      'Rethinking local storage and sync so farmers never lose an expense entry when mobile connectivity drops.',
    workedOn: [
      'Mapped out the core field-expense data model centered on seeds, fertilizer, labor, and harvest sales.',
      'Simplified mobile input screens to require fewer taps and clearer labels.',
    ],
    learned: [
      'Offline-first is a data-model decision, not just a caching layer added at the end.',
      'Clarity and low cognitive load matter far more than squeezing extra features onto one screen.',
    ],
    challenges: [
      'Handling record sync conflicts gracefully when a device reconnects after days offline.',
    ],
    progress: 'Phase 2 Android development actively underway.',
    nextSteps: [
      'Complete local-to-Supabase sync testing on low-end Android devices.',
      'Prepare guided UI feedback sessions with early farming family testers.',
    ],
  },
  {
    slug: 'redesigning-personal-hub-figma',
    title: 'Aligning My Personal Founder Portfolio with the Approved Figma Design',
    date: 'DEC 2026',
    isoDate: '2026-12-24',
    project: 'Personal Founder Hub',
    projectSlug: 'personal-founder-hub',
    summary:
      'Transitioning the portfolio to the approved dark-and-orange Figma design while keeping brand boundaries clear.',
    workedOn: [
      'Extracted exact color tokens (#121212, #FD6F00, #FEFEFE), typography (K2D + Lato), and layout patterns from Figma.',
      'Restructured routes cleanly around /about, /projects, /media, /build-in-public, /notes, and /contact.',
    ],
    learned: [
      'A personal identity hub works best when it introduces product and creator brands clearly without blending them together.',
    ],
    challenges: [
      'Keeping contrast strong and readable across dark surfaces and muted labels on mobile.',
    ],
    progress: 'Core layout and multi-page structure complete; ready for real photography and final domain.',
    nextSteps: [
      'Add final approved personal headshot to the Hero and About sections.',
      'Wire up server-side YouTube Data API and production contact submission endpoint.',
    ],
  },
  {
    slug: 'building-ai-content-pipeline',
    title: 'Experimenting with n8n & LLM Workflows for Solo Media Production',
    date: 'NOV 2026',
    isoDate: '2026-11-22',
    project: 'AI Content & Workflow Engine',
    projectSlug: 'ai-content-pipeline',
    summary:
      'Turning rough notes and research bullets into structured outlines without losing authentic personal voice.',
    workedOn: [
      'Connected raw note capture to an n8n orchestration flow using OpenAI and Gemini APIs.',
      'Added explicit review steps so every output is edited by hand before publication.',
    ],
    learned: [
      'Automation shines at eliminating formatting friction, not replacing thinking or lived experience.',
    ],
    challenges: [
      'Preventing generic tone across multi-step LLM prompt chains.',
    ],
    progress: 'Operational internally for drafting and outlining.',
    nextSteps: [
      'Refine prompt templates and document reusable automation patterns.',
    ],
  },
];
