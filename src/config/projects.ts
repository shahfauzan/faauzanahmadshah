import { allProjectCategories, type ProjectCategoryKey } from './project-categories';
import { projectLinks } from './project-links';

export type ProjectStatus = 'Live' | 'In Development' | 'Testing' | 'Experimental' | 'Planned' | 'Archived' | 'Completed';
export type FeatureStatus = 'Implemented' | 'Testing' | 'Planned';
export interface ProjectFeatureItem { label: string; description?: string; status: FeatureStatus }
export interface ProjectScreenshot { src: string; alt: string; caption?: string }
export interface ProjectDetailSection { title: string; body: string }
export interface ProjectConfigItem {
  id: string; slug: string; name: string; alternateName?: string; brand: string; tagline?: string;
  category: string; categories: Exclude<ProjectCategoryKey, 'all'>[]; status: ProjectStatus;
  shortDescription: string; fullDescription: string; overview: string; problem: string; solution: string;
  involvement: string; platforms: string[]; technologies: string[]; technologiesNote?: string;
  features: ProjectFeatureItem[]; extraSections?: ProjectDetailSection[]; developmentJourney: string[];
  challenges: string[]; futureDirection: string; screenshots: ProjectScreenshot[]; screenshotsNote: string;
  websiteUrl: string; androidUrl: string; repositoryUrl: string; documentationUrl: string; releasesUrl?: string; downloadUrl?: string;
  previewUrl?: string; previewImage?: string; iconUrl?: string; repositoryPending?: boolean; showFarmFamilySocials?: boolean; relatedProjects: string[]; accentLabel: string;
}

const emptyMedia: ProjectScreenshot[] = [];
const defineProject = (p: Omit<ProjectConfigItem, 'websiteUrl'|'androidUrl'|'repositoryUrl'|'documentationUrl'|'releasesUrl'|'downloadUrl'> & { linkKey: string }) => {
  const { linkKey, ...project } = p;
  return { ...project, ...projectLinks[linkKey], repositoryPending: false };
};

// One source of truth powers cards, internal details, and all external actions.
export const projectsConfig: ProjectConfigItem[] = [
  defineProject({
    id:'farm-family', slug:'farm-family', linkKey:'farm-family', name:'Farm Family', brand:'Farm Family', tagline:'Grow Together. Prosper Together.',
    category:'AgriTech / Farming Management', categories:['agritech','android-apps','web-apps'], status:'In Development',
    shortDescription:'A Nepal-focused AgriTech product for farming families to manage agricultural activities and records. The Android application is the primary product, with a complementary web experience.',
    fullDescription:'Farm Family is a Nepal-focused AgriTech product designed to help farming families manage agricultural activities and records. The Android application is the primary product; its public website is a complementary web experience.',
    overview:'The product brings family farm management, expense records, harvest records, and sales records into a more organized digital workflow.',
    problem:'Farm records can be difficult to maintain when expenses, harvest information, and sales are scattered across notes and conversations.',
    solution:'A family-oriented product concept that brings common agricultural records and activity management together across Android and web.',
    involvement:'Founder and product developer.', platforms:['Primary: Android application','Complementary web experience'], technologies:[],
    features:[{label:'Farm expense management',status:'Testing'},{label:'Harvest records',status:'Testing'},{label:'Sales records',status:'Testing'},{label:'Family farm management',status:'Planned'},{label:'Android application (primary product)',status:'Testing'},{label:'Complementary web experience',status:'Implemented'}],
    developmentJourney:['The public web experience is live.','Android remains the primary product and is in development.','Product workflows are being refined around farming family records.'],
    challenges:['Keeping records clear and dependable in varied connectivity conditions.','Reducing product complexity for real farming families.'],
    futureDirection:'Continue developing the Android application and refine record keeping and synchronization workflows.', screenshots:emptyMedia,
    screenshotsNote:'A live website preview is provided below. Verified Android screenshots and launcher icon are not available in this portfolio workspace.',
    previewUrl:'https://farm-family-website.farmfamily-app.workers.dev/', previewImage:'/images/farm-family-website-preview.png', iconUrl:'/images/farm-family-favicon.ico',
    showFarmFamilySocials:true, relatedProjects:['fr-shah-digital-hub'], accentLabel:'Android-first AgriTech',
  }),
  defineProject({
    id:'fr-shah-digital-hub', slug:'fr-shah-digital-hub', linkKey:'fr-shah-digital-hub', name:'FR SHAH Digital Hub', brand:'FR SHAH Digital Hub',
    category:'Digital Product Directory', categories:['digital-platforms','web-apps'], status:'Completed',
    shortDescription:'My first Digital Hub: a centralized platform for discovering digital products, applications, websites, tools, projects, and experiments.',
    fullDescription:'My first Digital Hub — a centralized digital platform for discovering and accessing digital products, applications, websites, tools, projects, and experiments.',
    overview:'The live website presents the Digital Hub as a centralized home for independent digital work.',
    problem:'Digital products and experiments can be scattered across separate links and pages.',
    solution:'A single digital hub brings discovery and product access into one destination.',
    involvement:'Founder and product developer.', platforms:['Web'], technologies:[],
    features:[{label:'Digital product discovery',status:'Implemented'},{label:'Android application directory',status:'Implemented'},{label:'Web application directory',status:'Implemented'},{label:'Project information',status:'Implemented'},{label:'Individual product pages and shareable URLs',status:'Implemented'},{label:'APK, release, update, and version information',status:'Testing'}],
    developmentJourney:['The website is live and serves as the first Digital Hub.','Directory and product page capabilities are presented on the live product.'],
    challenges:['Keeping product details and release information current.'], futureDirection:'Continue improving product discovery and information quality.',
    screenshots:emptyMedia, screenshotsNote:'A live website preview is provided below. A locally verified logo asset was not present in this workspace.',
    previewUrl:'https://fauzan-shah-digital-hub.netlify.app/', iconUrl:'/images/digital-hub-favicon.ico',
    relatedProjects:['farm-family','fr-language-atlas'], accentLabel:'Completed Web Product',
  }),
  defineProject({
    id:'fr-language-atlas', slug:'fr-language-atlas', linkKey:'fr-language-atlas', name:'FR Language Atlas', brand:'FR Language Atlas',
    category:'Programming & Technology Reference', categories:['edtech','web-apps'], status:'Completed',
    shortDescription:'A programming, computer, and technology language reference application. It is a reference product, not a translation application.',
    fullDescription:'FR Language Atlas is a programming, computer, and technology language reference application for discovering and comparing structured information.',
    overview:'This is a reference application for technology languages, not a human-language translation tool.',
    problem:'Learning about programming and technology languages often involves searching across fragmented references.',
    solution:'A structured application for discovering language entries and comparing useful information.',
    involvement:'Product developer.', platforms:['Application'], technologies:[],
    features:[{label:'Searchable language reference',status:'Implemented'},{label:'Language discovery, categories, and filters',status:'Implemented'},{label:'Individual language information',status:'Implemented'},{label:'Language comparison and bookmarking',status:'Testing'},{label:'Offline structured data and PDF exports',status:'Testing'}],
    developmentJourney:['The application is completed.','Source repository and official FR SHAH Digital Hub download page are linked directly.'],
    challenges:['Preserving the distinction between technology reference and translation.'], futureDirection:'Continue refining language reference content and offline exports.',
    screenshots:emptyMedia, screenshotsNote:'No verified app screenshot or source icon is present in this workspace. Official app downloads are served from FR SHAH Digital Hub.',
    relatedProjects:['fr-shah-digital-hub'], accentLabel:'Completed Reference App',
  }),
  defineProject({
    id:'fr-speak-30', slug:'fr-speak-30', linkKey:'fr-speak-30', name:'FR Speak 30', brand:'FR Speak 30',
    category:'Speaking Practice / Progress Tracking', categories:['android-apps','experiments'], status:'Completed',
    shortDescription:'A 30-day speaking practice and progress-tracking application for organizing practice videos, scripts, and self-evaluation.',
    fullDescription:'FR Speak 30 is a 30-day speaking practice and progress-tracking application. It organizes practice material and supports manual review over time.',
    overview:'The project centers on a structured 30-day speaking practice routine and a personal library of practice material.',
    problem:'Practice recordings, scripts, and reflections can be hard to organize consistently across a month-long challenge.',
    solution:'A challenge-oriented workflow for organizing daily videos, scripts, notes, and progress comparisons.',
    involvement:'Product developer.', platforms:['Android application'], technologies:[],
    features:[{label:'30-day challenge tracking',status:'Implemented'},{label:'Video import, organization, library, and playback',status:'Implemented'},{label:'Script library',status:'Implemented'},{label:'Manual self-evaluation and speaking progress analytics',status:'Implemented'},{label:'Day-to-day comparison, search, filters, tags, and notes',status:'Implemented'}],
    developmentJourney:['The application is completed.','Repository and release destinations are linked directly to the supplied GitHub project.'],
    challenges:['Making progress review useful while leaving evaluation in the user’s hands.'], futureDirection:'Share verified application screenshots and release details as they become available.',
    screenshots:emptyMedia, screenshotsNote:'No verified application screenshot or icon is available in this portfolio workspace.',
    iconUrl:'/images/fr-speak-30-icon.svg', relatedProjects:['fr-language-atlas'], accentLabel:'Completed Android App',
  }),
  defineProject({
    id:'fr-shah-mediaflow', slug:'fr-shah-mediaflow', linkKey:'fr-shah-mediaflow', name:'FR SHAH MediaFlow', brand:'FR SHAH MediaFlow',
    category:'Content & Workflow Experiment', categories:['ai-automation','experiments'], status:'Experimental',
    shortDescription:'An experimental personal AI content and workflow engine exploring how finalized content can be organized, prepared, and distributed through a centralized workflow.',
    fullDescription:'FR SHAH MediaFlow is an experimental personal AI content and workflow engine. It explores how finalized content might be organized, prepared, and distributed across multiple social platforms through a centralized workflow.',
    overview:'This project is an experiment in centralized content workflow design. Planned automation and platform integrations are not presented as completed functionality.',
    problem:'Preparing the same finalized content for multiple destinations can involve repetitive organization and workflow steps.',
    solution:'Explore a central workflow for organizing and preparing content before distribution.',
    involvement:'Project creator.', platforms:['Experimental workflow'], technologies:[],
    features:[{label:'Responsive navigation and safe empty states',status:'Implemented'},{label:'Local media asset selection',status:'Implemented'},{label:'Human approval required before publishing',status:'Implemented'},{label:'Platform publishing adapters and live integrations',status:'Planned'},{label:'AI-assisted captions and titles',status:'Planned'}],
    developmentJourney:['The project is experimental.','Repository is available; platform integrations and automation require further verification.'],
    challenges:['Separating useful workflow support from unverified automation claims.'], futureDirection:'Validate each workflow step before describing it as implemented.',
    screenshots:emptyMedia, screenshotsNote:'The repository contains a genuine brand mark. Publishing adapters are not enabled, so platform delivery is not shown as working.',
    iconUrl:'/images/fr-shah-mediaflow-icon.svg', relatedProjects:['fr-speak-30'], accentLabel:'Experimental',
  }),
];

export const projectFilterCategories = allProjectCategories.filter((category) =>
  category.key === 'all' || projectsConfig.some((project) => project.categories.includes(category.key as Exclude<ProjectCategoryKey, 'all'>))
);
