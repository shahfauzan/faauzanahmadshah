import type { BackendRequirement } from './analytics-types';

/**
 * Documents required server-side credentials for future Phase 2 / backend API work.
 * Contains ONLY variable names and integration notes — NEVER actual secret values.
 */
export const backendIntegrationRequirements: BackendRequirement[] = [
  {
    id: 'youtube-public-feed',
    platform: 'YouTube Data API v3',
    purpose: 'Public channel information, latest videos, thumbnails, publication dates & video URLs',
    scope: 'public_content',
    status: 'Public data available',
    requiredEnvVars: [
      'YOUTUBE_API_KEY',
      'CREATOR_YOUTUBE_CHANNEL_ID',
      'FARM_FAMILY_YOUTUBE_CHANNEL_ID',
    ],
    notes:
      'The portfolio calls a Cloudflare Worker by brand route. The Worker reads its API key from a secret binding and channel IDs from separate configuration bindings; OAuth is not used.',
  },
  {
    id: 'youtube-private-analytics',
    platform: 'YouTube Analytics API',
    purpose: 'Watch time, audience retention, CTR, and private channel insights',
    scope: 'private_analytics',
    status: 'Authentication required',
    requiredEnvVars: ['GOOGLE_OAUTH_CLIENT_ID', 'GOOGLE_OAUTH_CLIENT_SECRET', 'GOOGLE_OAUTH_REFRESH_TOKEN'],
    notes: 'Requires OAuth 2.0 consent with yt-analytics.readonly scope.',
  },
  {
    id: 'instagram-meta-graph',
    platform: 'Meta Graph API (Instagram)',
    purpose: 'Recent posts/Reels, follower counts, reach & engagement insights',
    scope: 'private_analytics',
    status: 'Authentication required',
    requiredEnvVars: [
      'META_APP_ID',
      'META_APP_SECRET',
      'IG_CREATOR_USER_ID',
      'IG_FARM_FAMILY_USER_ID',
    ],
    notes:
      'Requires Instagram Professional/Creator/Business account linked to a Facebook Page and authorized Meta Graph API access token.',
  },
  {
    id: 'facebook-meta-graph',
    platform: 'Meta Graph API (Facebook Pages)',
    purpose: 'Page followers, post reach & engagement insights',
    scope: 'private_analytics',
    status: 'Authentication required',
    requiredEnvVars: ['META_PAGE_ACCESS_TOKEN_CREATOR', 'META_PAGE_ACCESS_TOKEN_FARM_FAMILY'],
    notes: 'Requires pages_read_engagement and read_insights permissions.',
  },
  {
    id: 'tiktok-display-api',
    platform: 'TikTok Display / Research API',
    purpose: 'Public video list, profile counts & authorized creator metrics',
    scope: 'private_analytics',
    status: 'Authentication required',
    requiredEnvVars: ['TIKTOK_CLIENT_KEY', 'TIKTOK_CLIENT_SECRET'],
    notes: 'Requires approved TikTok developer app and OAuth authorization per account.',
  },
  {
    id: 'telegram-bot-api',
    platform: 'Telegram Bot API',
    purpose: 'Public channel member count (getChatMemberCount)',
    scope: 'public_profile',
    status: 'Not yet integrated',
    requiredEnvVars: ['TELEGRAM_BOT_TOKEN', 'TELEGRAM_CREATOR_CHAT_ID'],
    notes: 'Server-side only; bot must be added as channel admin to read member counts.',
  },
];
