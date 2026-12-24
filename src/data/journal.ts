export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  category: string;
  project: string;
  projectSlug?: string;
  image?: string;
  summary: string;
  workedOn: string[];
  learned: string[];
  challenges: string[];
  progress: string;
  nextSteps: string[];
}

/**
 * Genuine product development, research, experiments, and progress updates.
 * Farm Family updates are prioritized here.
 * Removed generic portfolio alignment and social media workflow placeholder entries.
 * Do not fabricate development dates or unverified milestones.
 */
export const journalEntries: JournalEntry[] = [
  {
    slug: 'offline-first-architecture-farm-family',
    title: 'Designing Offline-First Field Entry for Farm Family',
    date: 'DEC 2026',
    isoDate: '2026-12-18',
    category: 'Architecture & Data Reliability',
    project: 'Farm Family',
    projectSlug: 'farm-family',
    summary:
      'Rethinking local storage and synchronization so farming families never lose an expense, harvest, or sales entry when mobile connectivity drops.',
    workedOn: [
      'Mapped out the core farm record data model centered on expenses, harvests, sales, and agricultural activities.',
      'Simplified mobile input screens to require fewer taps and clearer labels for field conditions.',
    ],
    learned: [
      'Offline-first is a data-model decision, not just a caching layer added at the end.',
      'Clarity and low cognitive load matter far more than squeezing extra features onto one screen.',
    ],
    challenges: [
      'Handling record sync conflicts gracefully when a device reconnects after being offline.',
      'Keeping local storage predictable and reliable across lower-end Android devices.',
    ],
    progress: 'Ongoing Android and web synchronization design and testing.',
    nextSteps: [
      'Validate local-to-Supabase sync behavior on real mobile connections.',
      'Gather guided UI feedback from early farming family testers.',
    ],
  },
  {
    slug: 'improving-data-reliability-farm-family',
    title: 'Product Design Decisions & Data Reliability in Farm Family',
    date: 'PENDING DATE',
    isoDate: '2026-12-01',
    category: 'Product Design',
    project: 'Farm Family',
    projectSlug: 'farm-family',
    summary:
      'Exploring how clear visual structure, conservative validation, and simple family-oriented workflows reduce recording errors.',
    workedOn: [
      'Documented core user flows for recording farm expenses, harvests, and seasonal sales.',
      'Reviewed validation rules to prevent silent missing entries or ambiguous units.',
    ],
    learned: [
      'Good product design in AgriTech prioritizes trust and recoverability over visual complexity.',
    ],
    challenges: [
      'Supporting varied farming workflows while keeping the everyday interface calm and simple.',
    ],
    progress: 'Iterative product design and workflow refinement.',
    nextSteps: [
      'Incorporate findings from upcoming field trials into the connected web and Android experience.',
    ],
  },
];
