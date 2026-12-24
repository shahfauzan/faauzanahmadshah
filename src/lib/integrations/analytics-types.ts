import type { BrandOwnership, IntegrationStatus, MetricScope } from '../../config/social-types';

/**
 * Private analytics contract for future backend / OAuth integrations.
 *
 * All OAuth access tokens, refresh tokens, and API secrets MUST live strictly
 * in server-side environment secrets (e.g. Cloudflare Worker secrets or Netlify
 * environment variables). Never import secrets into frontend Astro components.
 */
export interface PrivateAnalyticsSnapshot {
  brand: BrandOwnership;
  platform: 'youtube' | 'instagram' | 'tiktok' | 'facebook' | 'telegram';
  scope: MetricScope;
  status: IntegrationStatus;
  /** ISO 8601 timestamp of last verified fetch, or null when never connected. */
  lastVerifiedAt: string | null;
  followersOrSubscribers: number | null;
  views: number | null;
  reach: number | null;
  engagementRate: number | null;
}

export interface BackendRequirement {
  id: string;
  platform: string;
  purpose: string;
  scope: MetricScope | 'public_content';
  status: IntegrationStatus;
  requiredEnvVars: string[];
  notes: string;
}
