import { creatorSocialsConfig } from '../config/creator-socials';

export interface MediaContentPillar {
  id: string;
  title: string;
  description: string;
}

/**
 * Creator Brand metadata strictly for Group 2: Faauzan Shah | Figuring Out.
 * Never mix Farm Family product content or personal social links here.
 */
export const mediaBrand = {
  name: creatorSocialsConfig.brandName,
  tagline: creatorSocialsConfig.tagline ?? 'Business • Money • Entrepreneurship • Learning',
  quote:
    creatorSocialsConfig.quote ??
    'I’m figuring things out by learning, questioning, and sharing what I discover along the way.',
  description:
    '“I’m figuring things out by learning, questioning, and sharing what I discover along the way.”',
  contentIdentity: creatorSocialsConfig.contentIdentity ?? [
    'YouTube videos and Shorts',
    'Ideas, lessons and mental models',
    'Books, business and self-improvement',
    'Entrepreneurship and learning',
  ],
  youtubeChannelId: creatorSocialsConfig.youtubeChannelId ?? null,
  youtubeChannelUrl:
    creatorSocialsConfig.profiles.find((p) => p.id === 'youtube')?.url ?? '',
  instagramProfileUrl:
    creatorSocialsConfig.profiles.find((p) => p.id === 'instagram')?.url ?? '',
  tiktokProfileUrl:
    creatorSocialsConfig.profiles.find((p) => p.id === 'tiktok')?.url ?? '',
  facebookProfileUrl:
    creatorSocialsConfig.profiles.find((p) => p.id === 'facebook')?.url ?? '',
  telegramProfileUrl:
    creatorSocialsConfig.profiles.find((p) => p.id === 'telegram')?.url ?? '',
  socials: creatorSocialsConfig.profiles,
};

/**
 * Content pillars describing what the creator brand publishes.
 * Does NOT fabricate video IDs, upload dates, thumbnails, or view counts.
 */
export const creatorContentPillars: MediaContentPillar[] = [
  {
    id: 'pillar-youtube',
    title: 'YouTube Videos & Shorts',
    description:
      'Long-form reflections and concise Shorts published on @faauzanshahfiguringout.',
  },
  {
    id: 'pillar-mental-models',
    title: 'Ideas, Lessons & Mental Models',
    description:
      'Structured thinking frameworks and honest takeaways from real-world experimentation.',
  },
  {
    id: 'pillar-books-business',
    title: 'Books, Business & Self-Improvement',
    description:
      'Notes from books, entrepreneurship studies, and practical personal development.',
  },
];
