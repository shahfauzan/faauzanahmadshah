export interface ProjectLinkSet {
  websiteUrl: string;
  androidUrl: string;
  repositoryUrl: string;
  documentationUrl: string;
  releasesUrl?: string;
  downloadUrl?: string;
}

/** Verified destinations supplied by Faauzan. Empty means a destination is not yet available. */
export const projectLinks: Record<string, ProjectLinkSet> = {
  'farm-family': {
    websiteUrl: 'https://farm-family-website.farmfamily-app.workers.dev/', androidUrl: '', repositoryUrl: '', documentationUrl: '',
  },
  'fr-shah-digital-hub': {
    websiteUrl: 'https://fauzan-shah-digital-hub.netlify.app/', androidUrl: '', repositoryUrl: '', documentationUrl: '',
  },
  'fr-language-atlas': {
    websiteUrl: '',
    androidUrl: '',
    repositoryUrl: 'https://github.com/shahfauzan/Fr-language-atlas',
    documentationUrl: '',
    downloadUrl: 'https://fauzan-shah-digital-hub.netlify.app/app/fr-language-atlas-fe2713712abc4d92bb5b5cd3cd342991',
  },
  'fr-speak-30': {
    websiteUrl: '',
    androidUrl: '',
    repositoryUrl: 'https://github.com/shahfauzan/FR-CHALLANGER-2',
    documentationUrl: '',
    releasesUrl: 'https://github.com/shahfauzan/FR-CHALLANGER-2/releases',
    downloadUrl: 'https://fauzan-shah-digital-hub.netlify.app/app/fr-speak-30-72ce5f33c31f4246a1af6d05db29499d',
  },
  'fr-shah-mediaflow': {
    websiteUrl: '', androidUrl: '', repositoryUrl: 'https://github.com/shahfauzan/FR-SHAH-Media-Flow-', documentationUrl: '',
  },
};
