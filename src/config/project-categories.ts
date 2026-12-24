export type ProjectCategoryKey =
  | 'all'
  | 'web-apps'
  | 'android-apps'
  | 'ai-automation'
  | 'edtech'
  | 'agritech'
  | 'digital-platforms'
  | 'experiments';

export interface ProjectCategoryDefinition {
  key: ProjectCategoryKey;
  label: string;
}

export const allProjectCategories: ProjectCategoryDefinition[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'digital-platforms', label: 'Digital Platforms' },
  { key: 'edtech', label: 'Educational Technology' },
  { key: 'agritech', label: 'AgriTech' },
  { key: 'web-apps', label: 'Web Applications' },
  { key: 'android-apps', label: 'Android Applications' },
  { key: 'ai-automation', label: 'AI & Automation' },
  { key: 'experiments', label: 'Experiments' },
];
