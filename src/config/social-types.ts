export type SocialPlatformId =
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'x'
  | 'telegram'
  | 'whatsapp'
  | 'github'
  | 'youtube'
  | 'email';

export type BrandOwnership = 'personal' | 'creator' | 'farm-family';

/**
 * Explicit integration states for public content feeds and audience analytics.
 * Never use 'Connected' unless the live API integration has actually been verified.
 */
export type IntegrationStatus =
  | 'Connected'
  | 'Public data available'
  | 'Authentication required'
  | 'Not yet integrated';

export type MetricScope = 'public_profile' | 'private_analytics';

export interface SocialProfile {
  id: SocialPlatformId;
  brand: BrandOwnership;
  name: string;
  handle: string;
  url: string;
  bgStyle: string;
  iconColor: string;
  homeFeatured?: boolean;
  /** Optional stable identifier (e.g. YouTube UC... channel ID) when verified. */
  stableId?: string;
  /** Optional short aria-label override for screen readers. */
  ariaLabel?: string;
}

export interface SocialBrandGroupConfig {
  brand: BrandOwnership;
  groupLabel: string;
  brandName: string;
  tagline?: string;
  description: string;
  quote?: string;
  websiteUrl?: string;
  androidAppUrl?: string;
  youtubeChannelId?: string | null;
  contentIdentity?: string[];
  profiles: SocialProfile[];
}
