import type { BrandOwnership } from '../../config/social-types';
import type { ContentFeedResult, YouTubeVideoItem } from './content-types';

/**
 * Public YouTube content retrieval interface.
 *
 * Rules:
 * - Only accepts an official, verified YouTube channel ID (format: UC...) or
 *   a server-side proxy endpoint returning normalized JSON.
 * - Never scrapes YouTube HTML pages or exposes API keys in client-side code.
 * - Returns an explicit 'deferred' state when unconfigured so the UI can show
 *   a direct channel link instead of fabricating videos or thumbnails.
 */
export interface YouTubeFeedConfig {
  brand: Extract<BrandOwnership, 'creator' | 'farm-family'>;
  channelName: string;
  channelUrl: string;
  /** Verified UC... channel ID (required for official YouTube Atom RSS feed or Data API). */
  channelId: string | null;
  /** Optional server-side API route (e.g. Cloudflare Worker / serverless endpoint). */
  backendEndpoint?: string;
}

export function getInitialYouTubeFeedState(
  config: YouTubeFeedConfig
): ContentFeedResult<YouTubeVideoItem> {
  if (!config.channelId && !config.backendEndpoint) {
    return {
      brand: config.brand,
      platform: 'youtube',
      integrationStatus: 'Not yet integrated',
      state: 'deferred',
      items: [],
      profileUrl: config.channelUrl,
      message:
        'Live video retrieval requires a verified YouTube channel ID (UC...) or a backend YouTube Data API v3 endpoint. No placeholder videos are shown.',
    };
  }

  if (config.backendEndpoint) {
    return {
      brand: config.brand,
      platform: 'youtube',
      integrationStatus: 'Public data available',
      state: 'loading',
      items: [],
      profileUrl: config.channelUrl,
      message: 'Loading latest published videos from the configured endpoint…',
    };
  }

  return {
    brand: config.brand,
    platform: 'youtube',
    integrationStatus: 'Public data available',
    state: 'empty',
    items: [],
    profileUrl: config.channelUrl,
    message:
      'Channel ID is configured, awaiting server-side feed sync to display published videos and Shorts.',
  };
}

/**
 * Safe runtime URL builder for official YouTube watch links.
 * Rejects non-YouTube URLs to prevent open redirects or malformed links.
 */
export function isValidYouTubeUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'www.youtube.com' ||
        parsed.hostname === 'youtube.com' ||
        parsed.hostname === 'youtu.be')
    );
  } catch {
    return false;
  }
}
