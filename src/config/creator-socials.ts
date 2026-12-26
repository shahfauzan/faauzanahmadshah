import type { SocialProfile, SocialBrandGroupConfig } from './social-types';

/**
 * GROUP 2 — Creator Brand: Faauzan Shah | Figuring Out
 * Strictly separate from personal-socials.ts and farm-family-socials.ts.
 * Do NOT add personal or Farm Family accounts here.
 */
export const creatorSocials: SocialProfile[] = [
  {
    id: 'youtube',
    brand: 'creator',
    name: 'YouTube',
    handle: '@faauzanshahfiguringout',
    url: 'https://youtube.com/@faauzanshahfiguringout',
    bgStyle: 'background-color: #FF0000;',
    iconColor: '#FFFFFF',
    stableId: '', // Populate verified UC... channel ID for YouTube Data API / RSS integration
    ariaLabel: 'Faauzan Shah | Figuring Out on YouTube (@faauzanshahfiguringout) — opens in a new tab',
  },
  {
    id: 'tiktok',
    brand: 'creator',
    name: 'TikTok',
    handle: '@faauzanshah.figuringout',
    url: 'https://www.tiktok.com/@faauzanshah.figuringout',
    bgStyle: 'background-color: #010101; box-shadow: -2px -2px 0 #00F2EA, 2px 2px 0 #FF0050;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Faauzan Shah | Figuring Out on TikTok (@faauzanshah.figuringout) — opens in a new tab',
  },
  {
    id: 'instagram',
    brand: 'creator',
    name: 'Instagram',
    handle: '@faauzanshah_figuringout',
    url: 'https://www.instagram.com/faauzanshah_figuringout',
    bgStyle:
      'background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);',
    iconColor: '#FFFFFF',
    ariaLabel:
      'Faauzan Shah | Figuring Out on Instagram (@faauzanshah_figuringout) — opens in a new tab',
  },
  {
    id: 'facebook',
    brand: 'creator',
    name: 'Facebook',
    handle: 'Faauzan Shah | Figuring Out',
    url: 'https://www.facebook.com/share/1FxZDxpnzL/',
    bgStyle: 'background-color: #1877F2;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Faauzan Shah | Figuring Out on Facebook — opens in a new tab',
  },
  {
    id: 'telegram',
    brand: 'creator',
    name: 'Telegram',
    handle: '@FauzanShahFiguringOut',
    url: 'https://t.me/FauzanShahFiguringOut',
    bgStyle: 'background-color: #26A5E4;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Faauzan Shah | Figuring Out on Telegram (@FauzanShahFiguringOut) — opens in a new tab',
  },
];

export const creatorSocialsConfig: SocialBrandGroupConfig = {
  brand: 'creator',
  groupLabel: 'Group 2 — Creator Brand',
  brandName: 'Faauzan Shah | Figuring Out',
  tagline: 'Business • Money • Entrepreneurship • Learning',
  description:
    'I’m figuring things out by learning, questioning, and sharing what I discover along the way.',
  quote:
    'I’m figuring things out by learning, questioning, and sharing what I discover along the way.',
  youtubeChannelId: null, // Populate verified UC... channel ID during backend API setup
  contentIdentity: [
    'YouTube videos and Shorts',
    'Ideas, lessons and mental models',
    'Books, business and self-improvement',
    'Entrepreneurship and learning',
  ],
  profiles: creatorSocials,
};
