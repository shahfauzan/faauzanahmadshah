import { farmFamilySocialsConfig } from './farm-family-socials';

export interface ProjectLinkSet {
  /** Leave empty string until verified URL is confirmed. Empty links are hidden in UI. */
  websiteUrl: string;
  androidUrl: string;
  repositoryUrl: string;
  documentationUrl: string;
}

/**
 * Centralized project external URLs.
 * Do NOT invent URLs. Update entries here once verified URLs are provided.
 */
export const projectLinks: Record<string, ProjectLinkSet> = {
  'fr-shah-digital-hub': {
    websiteUrl: '',
    androidUrl: '', // Future Android app planned using same backend
    repositoryUrl: '',
    documentationUrl: '',
  },
  'fr-language-atlas': {
    websiteUrl: '',
    androidUrl: '',
    repositoryUrl: '',
    documentationUrl: '',
  },
  'farm-family': {
    websiteUrl: farmFamilySocialsConfig.websiteUrl,
    androidUrl: farmFamilySocialsConfig.androidAppUrl,
    repositoryUrl: '',
    documentationUrl: '',
  },
  'fr-shah-challenges': {
    websiteUrl: '',
    androidUrl: '',
    repositoryUrl: '',
    documentationUrl: '',
  },
  'ai-content-pipeline': {
    websiteUrl: '',
    androidUrl: '',
    repositoryUrl: '',
    documentationUrl: '',
  },
};
