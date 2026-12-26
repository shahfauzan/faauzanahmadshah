import type {
  SocialPlatformId,
  SocialProfile,
  SocialBrandGroupConfig,
} from './social-types';

export type { SocialPlatformId, SocialProfile, SocialBrandGroupConfig };

export const PERSONAL_EMAIL = 'faauzanahmadshah@gmail.com';
export const PERSONAL_WHATSAPP_NUMBER = '+977 9704201062';
export const PERSONAL_WHATSAPP_URL = 'https://wa.me/9779704201062';

/**
 * GROUP 1 — Personal Identity: Faauzan Ahmad Shah
 * Strictly separate from creator-socials.ts and farm-family-socials.ts.
 * Do NOT mix creator brand or Farm Family accounts into this array.
 */
export const personalSocials: SocialProfile[] = [
  {
    id: 'x',
    brand: 'personal',
    name: 'X',
    handle: '@faauzanahmad',
    url: 'https://x.com/faauzanahmad',
    bgStyle: 'background-color: #000000; border: 1px solid rgba(255,255,255,0.35);',
    iconColor: '#FFFFFF',
    homeFeatured: true,
    ariaLabel: 'Faauzan Ahmad Shah on X (@faauzanahmad) — opens in a new tab',
  },
  {
    id: 'instagram',
    brand: 'personal',
    name: 'Instagram',
    handle: '@faauzanahmadshah',
    url: 'https://www.instagram.com/faauzanahmadshah/',
    bgStyle:
      'background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);',
    iconColor: '#FFFFFF',
    homeFeatured: true,
    ariaLabel: 'Faauzan Ahmad Shah on Instagram (@faauzanahmadshah) — opens in a new tab',
  },
  {
    id: 'facebook',
    brand: 'personal',
    name: 'Facebook',
    handle: 'Faauzan Ahmad Shah',
    url: 'https://www.facebook.com/share/1DxBfUAgom/',
    bgStyle: 'background-color: #1877F2;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Faauzan Ahmad Shah on Facebook — opens in a new tab',
  },
  {
    id: 'tiktok',
    brand: 'personal',
    name: 'TikTok',
    handle: '@faauzanahmadshah',
    url: 'https://www.tiktok.com/@faauzanahmadshah',
    bgStyle: 'background-color: #010101; box-shadow: -2px -2px 0 #00F2EA, 2px 2px 0 #FF0050;',
    iconColor: '#FFFFFF',
    ariaLabel: 'Faauzan Ahmad Shah on TikTok (@faauzanahmadshah) — opens in a new tab',
  },
  {
    id: 'github',
    brand: 'personal',
    name: 'GitHub',
    handle: 'shahfauzan',
    url: 'https://github.com/shahfauzan',
    bgStyle: 'background-color: #24292F;',
    iconColor: '#FFFFFF',
    homeFeatured: true,
    ariaLabel: 'Faauzan Ahmad Shah on GitHub (shahfauzan) — opens in a new tab',
  },
  {
    id: 'email',
    brand: 'personal',
    name: 'Gmail',
    handle: PERSONAL_EMAIL,
    url: `mailto:${PERSONAL_EMAIL}`,
    bgStyle: 'background-color: #FFFFFF; border: 1px solid rgba(255,255,255,0.2);',
    iconColor: '#EA4335',
    homeFeatured: true,
    ariaLabel: `Email Faauzan Ahmad Shah via Gmail (${PERSONAL_EMAIL})`,
  },
  {
    id: 'whatsapp',
    brand: 'personal',
    name: 'WhatsApp',
    handle: PERSONAL_WHATSAPP_NUMBER,
    url: PERSONAL_WHATSAPP_URL,
    bgStyle: 'background-color: #25D366;',
    iconColor: '#FFFFFF',
    ariaLabel: `Chat with Faauzan Ahmad Shah on WhatsApp (${PERSONAL_WHATSAPP_NUMBER}) — opens in a new tab`,
  },
];

export const personalSocialsConfig: SocialBrandGroupConfig = {
  brand: 'personal',
  groupLabel: 'Group 1 — Personal Identity',
  brandName: 'Faauzan Ahmad Shah',
  description:
    'Official personal social profiles, software development profile, and direct contact channels.',
  profiles: personalSocials,
};
