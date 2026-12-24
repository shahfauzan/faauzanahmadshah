import type { BrandOwnership, IntegrationStatus } from '../../config/social-types';

export type ContentFeedState = 'loading' | 'loaded' | 'empty' | 'error' | 'deferred';

export interface YouTubeVideoItem {
  id: string;
  brand: Extract<BrandOwnership, 'creator' | 'farm-family'>;
  title: string;
  description?: string;
  publishedAt: string;
  thumbnailUrl: string;
  watchUrl: string;
  isShort?: boolean;
}

export interface YouTubeChannelInfo {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  subscriberCount?: number;
  videoCount?: number;
}

export interface ContentFeedResult<T> {
  brand: Extract<BrandOwnership, 'creator' | 'farm-family'>;
  platform: 'youtube' | 'instagram' | 'tiktok';
  integrationStatus: IntegrationStatus;
  state: ContentFeedState;
  items: T[];
  profileUrl: string;
  message: string;
  errorMessage?: string;
}
