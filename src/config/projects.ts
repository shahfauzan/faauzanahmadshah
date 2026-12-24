import { allProjectCategories, type ProjectCategoryKey } from './project-categories';
import { projectLinks } from './project-links';

export type ProjectStatus =
  | 'Live'
  | 'In Development'
  | 'Testing'
  | 'Experimental'
  | 'Planned'
  | 'Archived';

export type FeatureStatus = 'Implemented' | 'Testing' | 'Planned';

export interface ProjectFeatureItem {
  label: string;
  description?: string;
  status: FeatureStatus;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectDetailSection {
  title: string;
  body: string;
}

export interface ProjectConfigItem {
  id: string;
  slug: string;
  name: string;
  alternateName?: string;
  brand: string;
  tagline?: string;
  category: string;
  categories: Exclude<ProjectCategoryKey, 'all'>[];
  status: ProjectStatus;
  shortDescription: string;
  fullDescription: string;
  overview: string;
  problem: string;
  solution: string;
  involvement: string;
  platforms: string[];
  technologies: string[];
  technologiesNote?: string;
  features: ProjectFeatureItem[];
  extraSections?: ProjectDetailSection[];
  developmentJourney: string[];
  challenges: string[];
  futureDirection: string;
  screenshots: ProjectScreenshot[];
  screenshotsNote: string;
  websiteUrl: string;
  androidUrl: string;
  repositoryUrl: string;
  documentationUrl: string;
  showFarmFamilySocials?: boolean;
  relatedProjects: string[];
  accentLabel: string;
}

export const projectsConfig: ProjectConfigItem[] = [
  {
    id: 'fr-shah-digital-hub',
    slug: 'fr-shah-digital-hub',
    name: 'FR SHAH Digital Hub',
    brand: 'FR SHAH Digital Hub',
    category: 'Digital Platform / Application Distribution',
    categories: ['digital-platforms', 'web-apps'],
    status: 'In Development',
    shortDescription:
      'Independent digital platform designed to organize and distribute Android applications, websites, digital tools, software projects, and resources.',
    fullDescription:
      'FR SHAH Digital Hub is my first independent digital hub project. Its purpose is to provide a centralized catalog where digital products each have dedicated pages, shareable URLs, version details, and direct access.',
    overview:
      'Built as an independent digital platform separate from my personal portfolio and the Fauzan Shah | Figuring Out creator brand, FR SHAH Digital Hub brings Android apps, websites, tools, and software projects into one structured discovery experience.',
    problem:
      'Independent products, APKs, tools, and web projects often end up scattered across separate links, making them hard for users to discover, verify, and revisit for updates.',
    solution:
      'A structured product catalog where each application or tool receives its own dedicated detail page, shareable URL, update metadata, and organized download or launch flow.',
    involvement: 'Founder, platform architecture, full-stack web design, and product planning.',
    platforms: ['Web Platform', 'Future Android App (Planned)'],
    technologies: [
      'Full-Stack Web Platform',
      'Shared Backend & Database',
      'Authentication System',
      'File Management',
      'Settings & Notifications',
    ],
    technologiesNote:
      'Architecture reflects previously defined platform direction. Individual framework packages, live backend endpoints, and the companion Android app have not yet been verified inside this portfolio repository.',
    features: [
      { label: 'Structured product catalog & discovery', status: 'Planned' },
      { label: 'Individual application detail pages with shareable URLs', status: 'Planned' },
      { label: 'APK download support & version information', status: 'Planned' },
      { label: 'Update management direction', status: 'Planned' },
      { label: 'Shared backend with auth, file management, settings & notifications', status: 'Planned' },
      { label: 'Companion Android application sharing the same backend', status: 'Planned' },
    ],
    extraSections: [
      {
        title: 'Product Vision',
        body: 'Serve as a reliable, centralized distribution home for independent digital products, enabling straightforward discovery for Android apps, websites, tools, and software releases without conflating them with personal creator media.',
      },
      {
        title: 'Technical Architecture Direction',
        body: 'Designed around a full-stack website powered by a shared backend and database supporting authentication, file management, user settings, and notifications — preparing the foundation for a future Android application connected to the exact same backend.',
      },
    ],
    developmentJourney: [
      'Defined FR SHAH Digital Hub as an independent digital platform distinct from personal and creator identities.',
      'Outlined catalog structure, shareable product detail pages, APK distribution direction, and shared backend architecture.',
      'Pending verification of repository URL, live deployment URL, and finalized technical stack.',
    ],
    challenges: [
      'Ensuring safe APK hosting, clear versioning, and trustworthy update flows.',
      'Keeping the platform cleanly separated from Fauzan Shah | Figuring Out media content.',
    ],
    futureDirection:
      'Connect verified repository and deployment links, complete catalog detail pages, and develop the shared backend-powered Android companion app.',
    screenshots: [],
    screenshotsNote: 'Verified FR SHAH Digital Hub screenshots will be added once confirmed from the project workspace.',
    websiteUrl: projectLinks['fr-shah-digital-hub'].websiteUrl,
    androidUrl: projectLinks['fr-shah-digital-hub'].androidUrl,
    repositoryUrl: projectLinks['fr-shah-digital-hub'].repositoryUrl,
    documentationUrl: projectLinks['fr-shah-digital-hub'].documentationUrl,
    relatedProjects: ['fr-language-atlas', 'farm-family', 'fr-shah-challenges'],
    accentLabel: 'Independent Digital Platform',
  },
  {
    id: 'fr-language-atlas',
    slug: 'fr-language-atlas',
    name: 'FR Language Atlas',
    alternateName: 'Atlas Language',
    brand: 'FR Language Atlas',
    category: 'Educational Technology / Programming Language Reference',
    categories: ['edtech', 'web-apps'],
    status: 'In Development',
    shortDescription:
      'Interactive searchable reference application for exploring approximately 1,000 computer programming and technology languages — with offline data and PDF exports.',
    fullDescription:
      'FR Language Atlas (also recognized as Atlas Language) is an educational technology application built to help learners, students, and developers browse, search, filter, compare, bookmark, and export structured reference entries covering approximately 1,000 programming and technology languages.',
    overview:
      'This is an interactive software reference application, not a static PDF viewer and not a human language translation app. It organizes programming and technology languages into structured, browsable entries built for fast study and comparison.',
    problem:
      'Exploring the landscape of programming and technology languages usually means jumping across inconsistent wikis, scattered docs, and outdated lists with no offline study or clean export options.',
    solution:
      'A unified, searchable, offline-ready web reference combining fast filtering, side-by-side comparison, bookmarking, and flexible PDF export workflows (single entry, multi-select, category, search results, or full reference).',
    involvement: 'Product design, data structuring, frontend architecture, and PDF export workflow planning.',
    platforms: ['Web Application', 'Offline-Capable Browser Storage'],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'jsPDF',
      'LocalStorage',
      'IndexedDB',
      'Structured JSON Data',
      'Supabase (Optional Future)',
    ],
    technologiesNote:
      'Listed technologies reflect the previously associated project direction. Confirm the active FR Language Atlas repository before treating every listed tool as deployed in production.',
    features: [
      { label: 'Browse & search ~1,000 programming/technology languages', status: 'Planned' },
      { label: 'Filter & categorize reference entries', status: 'Planned' },
      { label: 'Individual language detail pages', status: 'Planned' },
      { label: 'Compare multiple languages side by side', status: 'Planned' },
      { label: 'Bookmark favorite languages locally', status: 'Planned' },
      { label: 'Offline structured data (JSON / LocalStorage / IndexedDB)', status: 'Planned' },
      { label: 'Individual, multi-language, category & search-result PDF exports', status: 'Planned' },
      { label: 'Complete reference PDF download', status: 'Planned' },
    ],
    extraSections: [
      {
        title: 'Educational Purpose',
        body: 'Help students, self-taught developers, and technology learners understand where different programming and technology languages fit, how they compare, and how to revisit structured summaries offline.',
      },
      {
        title: 'Search & Filtering Experience',
        body: 'Designed for fast discovery across approximately 1,000 structured programming and technology language entries, allowing learners to browse, search, and filter by category rather than scrolling through a static document.',
      },
      {
        title: 'Comparison & Bookmarking',
        body: 'Planned side-by-side comparison views help learners evaluate differences between languages, while local bookmarking keeps important reference entries quick to revisit during study.',
      },
      {
        title: 'Offline Capabilities',
        body: 'Architected around structured JSON data cached via browser storage (LocalStorage and IndexedDB) so entries remain browsable offline on desktop and mobile devices.',
      },
      {
        title: 'PDF Export Functionality',
        body: 'Planned jsPDF export workflows cover individual language sheets, multi-language comparisons, filtered categories, search results, and a complete reference PDF download.',
      },
    ],
    developmentJourney: [
      'Scoped the reference application around approximately 1,000 programming and technology languages with structured fields.',
      'Defined core study workflows: search, filtering, comparison, bookmarking, offline access, and flexible PDF export.',
      'Awaiting verified repository URL, live deployment URL, and screenshots to confirm implemented vs. planned production state.',
    ],
    challenges: [
      'Keeping large structured datasets (~1,000 entries) fast to search and filter offline on mobile and low-end devices.',
      'Formatting readable, well-paginated PDFs dynamically across single and bulk exports.',
    ],
    futureDirection:
      'Verify live app and repository links, expand structured entries, and evaluate optional Supabase syncing for cross-device bookmarks.',
    screenshots: [],
    screenshotsNote: 'Verified FR Language Atlas screenshots will be added once exported from the active app.',
    websiteUrl: projectLinks['fr-language-atlas'].websiteUrl,
    androidUrl: projectLinks['fr-language-atlas'].androidUrl,
    repositoryUrl: projectLinks['fr-language-atlas'].repositoryUrl,
    documentationUrl: projectLinks['fr-language-atlas'].documentationUrl,
    relatedProjects: ['fr-shah-digital-hub'],
    accentLabel: 'Educational Technology',
  },
  {
    id: 'farm-family',
    slug: 'farm-family',
    name: 'Farm Family',
    brand: 'Farm Family',
    tagline: 'Grow Together. Prosper Together.',
    category: 'AgriTech / Farming Management',
    categories: ['agritech', 'android-apps', 'web-apps'],
    status: 'In Development',
    shortDescription:
      'Nepal-focused farming management product helping farming families organize expenses, harvests, sales, and agricultural activities across Android and web.',
    fullDescription:
      'Farm Family is an independent AgriTech product built separately from my personal and creator brands. Its mission is to make practical digital farming management accessible to small and medium farming families in Nepal.',
    overview:
      'Farm Family connects a mobile-first Android application with a web companion so farming families can record daily agricultural activities and understand their seasonal economics clearly without relying on scattered paper notes.',
    problem:
      'Smallholder farming families frequently pay for seeds, fertilizer, irrigation, and labor across multiple weeks before selling a harvest. Without a straightforward, offline-friendly ledger, calculating true seasonal profit becomes guesswork.',
    solution:
      'A calm, family-oriented farming management experience designed around clear expense, harvest, sales, and activity recording that works reliably in real field conditions.',
    involvement: 'Founder, product design, system architecture, and full-stack/mobile development.',
    platforms: ['Android Application', 'Web Companion'],
    technologies: ['React / Next.js', 'Supabase', 'Tailwind CSS', 'Netlify', 'Android'],
    technologiesNote:
      'Technologies listed reflect the current verified association for Farm Family across web and Android development.',
    features: [
      { label: 'Core farm expense records & data architecture', status: 'Implemented' },
      { label: 'Web foundation & Supabase integration', status: 'Implemented' },
      { label: 'Android application & offline-first field entry', status: 'Testing' },
      { label: 'Harvest & sales record workflows', status: 'Testing' },
      { label: 'Family-oriented shared agricultural activity management', status: 'Planned' },
      { label: 'Seasonal insight summaries & regional pilots', status: 'Planned' },
    ],
    extraSections: [
      {
        title: 'Product Vision',
        body: 'Make practical, trustworthy digital farming management accessible to small and medium farming families in Nepal — helping households organize records together and make clearer seasonal decisions.',
      },
      {
        title: 'Android Application & Web Companion',
        body: 'Both the Android app and web companion belong to the single Farm Family product rather than being split into separate portfolio entries. This keeps product identity, roadmap, and official links unified.',
      },
      {
        title: 'Development Progress',
        body: 'Core expense records, data architecture, and the public web foundation with Supabase integration are in place. The Android application, offline-first field entry, and harvest/sales workflows are currently in testing, while family-shared activity management and seasonal insight summaries remain planned.',
      },
    ],
    developmentJourney: [
      'Established the core data architecture and public web foundation.',
      'Ongoing development and testing of the connected Android application and offline-first field entry flows.',
      'Iterating on harvest, sales, and expense workflows ahead of regional pilot feedback with farming families in Nepal.',
    ],
    challenges: [
      'Designing fast, low-friction data entry for real field conditions and intermittent mobile connectivity.',
      'Balancing simplicity for first-time smartphone users with accurate farm-level record keeping.',
    ],
    futureDirection:
      'Continue refining connected Android and web sync reliability, validate workflows with farming families in Nepal, and publish verified screenshots and official links.',
    screenshots: [],
    screenshotsNote: 'Verified Farm Family Android and web screenshots will be added as the current UI stabilizes.',
    websiteUrl: projectLinks['farm-family'].websiteUrl,
    androidUrl: projectLinks['farm-family'].androidUrl,
    repositoryUrl: projectLinks['farm-family'].repositoryUrl,
    documentationUrl: projectLinks['farm-family'].documentationUrl,
    showFarmFamilySocials: true,
    relatedProjects: ['fr-shah-digital-hub'],
    accentLabel: 'Independent Product Brand',
  },
  {
    id: 'fr-shah-challenges',
    slug: 'fr-shah-challenges',
    name: 'FR SHAH Challenges',
    brand: 'FR SHAH Challenges',
    category: 'Speech Practice / AI-assisted Evaluation',
    categories: ['ai-automation', 'experiments'],
    status: 'Experimental',
    shortDescription:
      'Speech-practice and evaluation concept designed around recording spoken presentations and assessing submissions through an API-based workflow.',
    fullDescription:
      'FR SHAH Challenges is an experimental speech-practice concept focused on helping speakers practice deliberately by recording speeches and exploring structured, API-based presentation evaluation.',
    overview:
      'Positioned honestly as an experimental project under exploration. It does not claim certified or professional speech assessment accuracy until a backend evaluation workflow is built, tested, and validated.',
    problem:
      'Practicing spoken presentations alone makes it hard to spot areas for improvement in delivery, clarity, structure, and overall presentation.',
    solution:
      'A guided workflow exploring speech recording, submission to an evaluation API, and structured feedback designed to encourage deliberate speaking practice.',
    involvement: 'Concept design, user workflow exploration, and evaluation rubric planning.',
    platforms: ['Web Experiment (Planned)'],
    technologies: ['Audio Recording (Concept)', 'API-Based Evaluation Workflow (Planned)', 'Web Frontend'],
    technologiesNote:
      'No operational speech-evaluation backend is present inside this portfolio repository; listed workflow components remain experimental/planned.',
    features: [
      { label: 'Project concept & practice workflow definition', status: 'Implemented' },
      { label: 'Speech recording & submission interface', status: 'Planned' },
      { label: 'API-based evaluation pipeline', status: 'Planned' },
      { label: 'Structured feedback on delivery, clarity, structure & presentation', status: 'Planned' },
    ],
    extraSections: [
      {
        title: 'Purpose',
        body: 'Support deliberate speaking practice by giving speakers a structured space to record presentations, review submissions, and iterate on delivery.',
      },
      {
        title: 'User Workflow & Evaluation Approach',
        body: 'Planned flow: a user records a speech → submits the recording → an API-based workflow evaluates the submission → structured improvement notes are returned. Evaluation quality will be validated honestly before claiming production readiness.',
      },
    ],
    developmentJourney: [
      'Defined the speech-practice concept and intended user submission workflow.',
      'Backend audio processing and evaluation API integration are pending Phase 2 / dedicated project implementation.',
    ],
    challenges: [
      'Providing genuinely helpful, non-generic feedback across diverse accents and speaking contexts.',
      'Building a reliable browser recording and playback experience across mobile devices.',
    ],
    futureDirection:
      'Prototype a minimal recording-and-assessment MVP, test feedback accuracy critically, and publish verified demo links if validated.',
    screenshots: [],
    screenshotsNote: 'Screenshots will be added once a working prototype UI is verified.',
    websiteUrl: projectLinks['fr-shah-challenges'].websiteUrl,
    androidUrl: projectLinks['fr-shah-challenges'].androidUrl,
    repositoryUrl: projectLinks['fr-shah-challenges'].repositoryUrl,
    documentationUrl: projectLinks['fr-shah-challenges'].documentationUrl,
    relatedProjects: ['fr-shah-digital-hub', 'ai-content-pipeline'],
    accentLabel: 'Experimental Concept',
  },
  {
    id: 'ai-content-pipeline',
    slug: 'ai-content-pipeline',
    name: 'AI Content & Workflow Engine',
    brand: 'Personal Experiment',
    category: 'AI & Automation',
    categories: ['ai-automation', 'experiments'],
    status: 'Experimental',
    shortDescription:
      'Modular n8n and LLM automation workflows that convert raw notes and ideas into structured drafts and research briefs.',
    fullDescription:
      'An internal automation experiment designed to reduce repetitive formatting and research overhead while keeping human editorial judgment firmly in control.',
    overview:
      'Built to streamline internal note structuring and research organization without replacing original thinking or automatically publishing unreviewed drafts.',
    problem:
      'Balancing product building with structured writing creates friction around turning rough notes into organized outlines.',
    solution:
      'Capture rough notes once, run them through modular LLM transformation steps via n8n, and review every output manually before use.',
    involvement: 'Workflow design, prompt engineering, and API integration.',
    platforms: ['Automation Workflows'],
    technologies: ['n8n', 'OpenAI API', 'Gemini API', 'Supabase', 'Webhooks'],
    features: [
      { label: 'Core draft-structuring workflow for internal experiments', status: 'Testing' },
      { label: 'Human-in-the-loop review gates before publishing', status: 'Implemented' },
      { label: 'Reusable automation blueprints for small teams', status: 'Planned' },
    ],
    developmentJourney: [
      'Connected note capture to an n8n orchestration workflow using OpenAI and Gemini APIs.',
      'Refining evaluation steps so structured outputs stay grounded and preserve authentic voice.',
    ],
    challenges: [
      'Preventing generic AI phrasing across multi-step prompt chains.',
      'Designing explicit review gates rather than blindly auto-publishing.',
    ],
    futureDirection:
      'Refine prompt templates and document repeatable automation patterns where useful.',
    screenshots: [],
    screenshotsNote: 'Internal workflow experiment — screenshots withheld until sanitized diagrams are ready.',
    websiteUrl: projectLinks['ai-content-pipeline'].websiteUrl,
    androidUrl: projectLinks['ai-content-pipeline'].androidUrl,
    repositoryUrl: projectLinks['ai-content-pipeline'].repositoryUrl,
    documentationUrl: projectLinks['ai-content-pipeline'].documentationUrl,
    relatedProjects: ['fr-shah-challenges'],
    accentLabel: 'Internal Experiment',
  },
];

/**
 * Only return categories that have actual projects (plus 'All Projects').
 */
export const projectFilterCategories = allProjectCategories.filter(
  (cat) =>
    cat.key === 'all' ||
    projectsConfig.some((project) => project.categories.includes(cat.key as Exclude<ProjectCategoryKey, 'all'>))
);
