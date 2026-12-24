import type { SocialProfile, SocialBrandGroupConfig } from './social-types';

/**
 * GROUP 3 — Product Brand: Farm Family
 * Independent AgriTech product identity.
 * Must remain completely separate from personal-socials.ts and creator-socials.ts.
 */
export const farmFamilySocials: SocialProfile[] = [
  {
    id: 'youtube',
    brand: 'farm-family',
    name: 'YouTube',
    handle: '@farmfamilyapp',
    url: 'https://youtube.com/@farmfamilyapp',
    bgStyle: 'background-color: #FF0000;',
    iconColor: '#FFFFFF',
    stableId: '', // Populate verified UC... channel ID for YouTube Data API / RSS integration
    ariaLabel: 'Farm Family on YouTube (@farmfamilyapp) — opens in a new tab',
  },
  {
    id: 'tiktok',
    brand: 'farm-family',
    name: 'TikTok',
    handle: '@farm_family.app',
    url: 'https://www.tiktok.com/@farm_family.app',
    bgStyle: 'background-color: #010101; box-shadow: -2px -2px 0 #00F2EA, 2px 2px 0 #FF0050;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Farm Family on TikTok (@farm_family.app) — opens in a new tab',
  },
  {
    id: 'instagram',
    brand: 'farm-family',
    name: 'Instagram',
    handle: '@farmfamilyapp',
    url: 'https://www.instagram.com/farmfamilyapp',
    bgStyle:
      'background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);',
    iconColor: '#FFFFFF',
    ariaLabel: 'Farm Family on Instagram (@farmfamilyapp) — opens in a new tab',
  },
  {
    id: 'facebook',
    brand: 'farm-family',
    name: 'Facebook',
    handle: 'Farm Family',
    url: 'https://www.facebook.com/share/1LA9fc8Ye5/',
    bgStyle: 'background-color: #1877F2;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Farm Family on Facebook — opens in a new tab',
  },
];

export const farmFamilySocialsConfig: SocialBrandGroupConfig = {
  brand: 'farm-family',
  groupLabel: 'Group 3 — Product Brand',
  brandName: 'Farm Family',
  tagline: 'Grow Together. Prosper Together.',
  description:
    'Independent AgriTech product helping farming families organize expenses, harvests, sales, and agricultural activities. Kept separate from personal and creator accounts.',
  websiteUrl: 'https://farm-family-website.farmfamily-app.workers.dev/',
  androidAppUrl: '', // Set Google Play / APK URL when published
  youtubeChannelId: null, // Populate verified UC... channel ID during backend API setup
  profiles: farmFamilySocials,
};
