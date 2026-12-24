export interface FeaturedVideo {
  id: string;
  title: string;
  topic: string;
  description: string;
  youtubeUrl: string;
  embedId?: string;
}

export const mediaBrand = {
  name: 'Faauzan Shah | Figuring Out',
  tagline: 'Technology, Entrepreneurship, Business, Psychology & Learning',
  description:
    'A separate creator and media brand where I explore ideas across technology, entrepreneurship, business, psychology, self-improvement, and digital creativity — learning out loud instead of pretending to have every answer.',
  topics: [
    'Technology',
    'Entrepreneurship',
    'Business',
    'Psychology',
    'Self-Improvement',
    'Learning',
    'Digital Creativity',
  ],
  socials: [
    { name: 'YouTube', handle: '@fauzanshah', url: 'https://www.youtube.com/@fauzanshah' },
    { name: 'Instagram', handle: '@fauzan_the_fear', url: 'https://www.instagram.com/fauzan_the_fear/' },
    { name: 'GitHub', handle: 'shahfauzan', url: 'https://github.com/shahfauzan' },
  ],
};

/**
 * Fallback manually curated slots when YOUTUBE_API_KEY is not yet configured.
 * Replace embedId and youtubeUrl with verified published video IDs.
 * No fake view counts, rankings, or fabricated upload dates are displayed.
 */
export const featuredVideos: FeaturedVideo[] = [
  {
    id: 'featured-1',
    title: 'Upcoming & Featured YouTube Dispatch',
    topic: 'Technology & Product Building',
    description:
      'Connect your official YouTube Data API key (YOUTUBE_API_KEY & YOUTUBE_CHANNEL_ID) or add verified video IDs in src/data/media.ts to display live embedded uploads here automatically.',
    youtubeUrl: 'https://www.youtube.com/@fauzanshah',
  },
  {
    id: 'featured-2',
    title: 'Entrepreneurship & First-Principles Thinking',
    topic: 'Business & Learning',
    description:
      'Long-form breakdowns exploring how practical products are conceived, built, and sustained without hype.',
    youtubeUrl: 'https://www.youtube.com/@fauzanshah',
  },
  {
    id: 'featured-3',
    title: 'AI Workflows & Digital Creativity',
    topic: 'AI & Systems',
    description:
      'Experiments documenting real automation workflows, learning systems, and creative tooling.',
    youtubeUrl: 'https://www.youtube.com/@fauzanshah',
  },
];
