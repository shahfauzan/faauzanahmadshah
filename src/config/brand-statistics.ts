import type { BrandOwnership, IntegrationStatus, MetricScope } from './social-types';
import { creatorSocialsConfig } from './creator-socials';
import { farmFamilySocialsConfig } from './farm-family-socials';

export interface PlatformStatistic {
  id: string;
  brand: BrandOwnership;
  platform: string;
  label: string;
  /** Distinguish public profile counts from OAuth-protected private analytics. */
  scope: MetricScope;
  /** Keep null until verified real count is fetched/provided. Never invent fake numbers. */
  count: string | null;
  status: IntegrationStatus;
  statusNote: string;
  profileUrl?: string;
}

export interface BrandStatisticsGroup {
  brandKey: 'farm-family' | 'creator' | 'community';
  brandName: string;
  summary: string;
  metrics: PlatformStatistic[];
}

function getProfileUrl(
  profiles: { id: string; url: string }[],
  platformId: string
): string | undefined {
  return profiles.find((p) => p.id === platformId)?.url || undefined;
}

/**
 * Centralized platform statistics configuration.
 * Strict rules:
 * - Never invent statistics or fake follower counts.
 * - Never use hardcoded sample metrics as real data.
 * - Never mark an integration as 'Connected' unless verified live.
 * - Keep Personal, Creator, and Farm Family metrics strictly separated.
 */
export const brandStatistics: BrandStatisticsGroup[] = [
  {
    brandKey: 'farm-family',
    brandName: 'Farm Family',
    summary: 'Independent AgriTech product — official audience & reach status',
    metrics: [
      {
        id: 'ff-youtube-subs',
        brand: 'farm-family',
        platform: 'YouTube',
        label: 'Subscribers & Views',
        scope: 'public_profile',
        count: null,
        status: 'Not yet integrated',
        statusNote: 'Requires YouTube Data API key and verified channel ID',
        profileUrl: getProfileUrl(farmFamilySocialsConfig.profiles, 'youtube'),
      },
      {
        id: 'ff-instagram-followers',
        brand: 'farm-family',
        platform: 'Instagram',
        label: 'Followers & Reach',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Detailed reach and insights require Meta Graph API OAuth access',
        profileUrl: getProfileUrl(farmFamilySocialsConfig.profiles, 'instagram'),
      },
      {
        id: 'ff-tiktok-followers',
        brand: 'farm-family',
        platform: 'TikTok',
        label: 'Followers & Views',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Creator analytics require authorized TikTok Display API / OAuth access',
        profileUrl: getProfileUrl(farmFamilySocialsConfig.profiles, 'tiktok'),
      },
      {
        id: 'ff-facebook-followers',
        brand: 'farm-family',
        platform: 'Facebook',
        label: 'Page Followers & Reach',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Page insights require Meta Graph API token with Page permissions',
        profileUrl: getProfileUrl(farmFamilySocialsConfig.profiles, 'facebook'),
      },
    ],
  },
  {
    brandKey: 'creator',
    brandName: 'Faauzan Shah | Figuring Out',
    summary: 'Creator & media brand — official audience & reach status',
    metrics: [
      {
        id: 'fo-youtube-subs',
        brand: 'creator',
        platform: 'YouTube',
        label: 'Subscribers & Views',
        scope: 'public_profile',
        count: null,
        status: 'Not yet integrated',
        statusNote: 'Requires YouTube Data API key and verified channel ID',
        profileUrl: getProfileUrl(creatorSocialsConfig.profiles, 'youtube'),
      },
      {
        id: 'fo-youtube-analytics',
        brand: 'creator',
        platform: 'YouTube Analytics',
        label: 'Watch Time & Engagement',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Private analytics require YouTube Analytics API OAuth 2.0 consent',
        profileUrl: getProfileUrl(creatorSocialsConfig.profiles, 'youtube'),
      },
      {
        id: 'fo-instagram-followers',
        brand: 'creator',
        platform: 'Instagram',
        label: 'Followers & Reach',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Reach and engagement insights require Meta Graph API OAuth access',
        profileUrl: getProfileUrl(creatorSocialsConfig.profiles, 'instagram'),
      },
      {
        id: 'fo-tiktok-followers',
        brand: 'creator',
        platform: 'TikTok',
        label: 'Followers & Views',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Requires authorized TikTok API access on a backend endpoint',
        profileUrl: getProfileUrl(creatorSocialsConfig.profiles, 'tiktok'),
      },
      {
        id: 'fo-facebook-followers',
        brand: 'creator',
        platform: 'Facebook',
        label: 'Page Followers & Reach',
        scope: 'private_analytics',
        count: null,
        status: 'Authentication required',
        statusNote: 'Page insights require Meta Graph API token with Page permissions',
        profileUrl: getProfileUrl(creatorSocialsConfig.profiles, 'facebook'),
      },
      {
        id: 'fo-telegram-members',
        brand: 'creator',
        platform: 'Telegram',
        label: 'Channel Members',
        scope: 'public_profile',
        count: null,
        status: 'Not yet integrated',
        statusNote: 'Requires server-side Telegram Bot API token (getChatMemberCount)',
        profileUrl: getProfileUrl(creatorSocialsConfig.profiles, 'telegram'),
      },
    ],
  },
  {
    brandKey: 'community',
    brandName: 'Building Globally',
    summary: 'Product & community base',
    metrics: [
      {
        id: 'bg-origin',
        brand: 'personal',
        platform: 'Origin',
        label: 'Based In',
        scope: 'public_profile',
        count: 'Nepal',
        status: 'Public data available',
        statusNote: 'Active base',
      },
    ],
  },
];
