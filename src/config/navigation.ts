export interface NavItem {
  href: string;
  label: string;
}

export const mainNavigation: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/media', label: 'Media' },
  { href: '/build-in-public', label: 'Building in Public' },
  { href: '/notes', label: 'Notes' },
  { href: '/contact', label: 'Contact' },
];

export const footerNavigation: NavItem[] = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/media', label: 'Media' },
  { href: '/build-in-public', label: 'Building in Public' },
  { href: '/notes', label: 'Notes' },
  { href: '/contact', label: 'Contact' },
];
