export interface SocialAccount {
  id: 'instagram' | 'tiktok' | 'facebook' | 'x' | 'telegram' | 'whatsapp' | 'github' | 'email';
  name: string;
  handle: string;
  url: string;
  bgStyle: string;
  iconColor: string;
  homeFeatured?: boolean;
}

export const WHATSAPP_NUMBER = '+977 9704201062';
export const WHATSAPP_URL = 'https://wa.me/9779704201062';
export const EMAIL_ADDRESS = 'faauzanahmadshah@gmail.com';

export const socialAccounts: SocialAccount[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@fauzan_the_fear',
    url: 'https://www.instagram.com/fauzan_the_fear/',
    bgStyle: 'background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);',
    iconColor: '#FFFFFF',
    homeFeatured: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'shahfauzan',
    url: 'https://github.com/shahfauzan',
    bgStyle: 'background-color: #24292F;',
    iconColor: '#FFFFFF',
    homeFeatured: true,
  },
  {
    id: 'email',
    name: 'Email',
    handle: EMAIL_ADDRESS,
    url: `mailto:${EMAIL_ADDRESS}`,
    bgStyle: 'background-color: #EA4335;',
    iconColor: '#FFFFFF',
    homeFeatured: true,
  },
  {
    id: 'x',
    name: 'X',
    handle: '@FauzanShah49',
    url: 'https://x.com/FauzanShah49',
    bgStyle: 'background-color: #000000; border: 1px solid rgba(255,255,255,0.35);',
    iconColor: '#FFFFFF',
    homeFeatured: true,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: WHATSAPP_NUMBER,
    url: WHATSAPP_URL,
    bgStyle: 'background-color: #25D366;',
    iconColor: '#FFFFFF',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@fauzan_shah.official',
    url: 'https://www.tiktok.com/@fauzan_shah.official?is_from_webapp=1&sender_device=pc',
    bgStyle: 'background-color: #010101; box-shadow: -2px -2px 0 #00F2EA, 2px 2px 0 #FF0050;',
    iconColor: '#FFFFFF',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'SHAHFAUZAN0.1',
    url: 'https://www.facebook.com/SHAHFAUZAN0.1',
    bgStyle: 'background-color: #1877F2;',
    iconColor: '#FFFFFF',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@FR_SHAH_FAUZAN',
    url: 'https://t.me/FR_SHAH_FAUZAN',
    bgStyle: 'background-color: #26A5E4;',
    iconColor: '#FFFFFF',
  },
];
