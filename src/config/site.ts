export interface SiteConfig {
  fullName: string;
  navbarBrand: string;
  footerBrand: string;
  creatorBrand: string;
  productBrand: string;
  location: string;
  tagline: string;
  description: string;
  email: string;
  whatsappNumber: string;
  whatsappUrl: string;
  siteUrl: string;
  copyrightYear: number;
  rotatingRoles: string[];
  philosophyQuote: string;
}

export const siteConfig: SiteConfig = {
  fullName: 'Faauzan Ahmad Shah',
  navbarBrand: 'Faauzan Shah',
  footerBrand: 'Faauzan Ahmad Shah',
  creatorBrand: 'Faauzan Shah | Figuring Out',
  productBrand: 'Farm Family',
  location: 'Nepal',
  tagline: 'Founder, Software Developer, Entrepreneur and Digital Creator based in Nepal.',
  description:
    'Discover Faauzan Ahmad Shah — founder, software developer, entrepreneur, and digital creator building Farm Family and documenting his journey through Faauzan Shah | Figuring Out.',
  email: 'faauzanahmadshah@gmail.com',
  whatsappNumber: '+977 9704201062',
  whatsappUrl: 'https://wa.me/9779704201062',
  siteUrl: 'https://fauzanshah.com',
  copyrightYear: 2026,
  rotatingRoles: [
    'Founder & Developer',
    'Software Developer',
    'Entrepreneur',
    'Digital Creator',
    'Graphic Designer',
    'AI Enthusiast',
    'Technology Builder',
    'Business & Product Builder',
    'Leadership & Learning',
  ],
  philosophyQuote:
    'I believe the fastest way to learn anything meaningful is to build with it, observe where things break, and document what actually works over the long term.',
};
