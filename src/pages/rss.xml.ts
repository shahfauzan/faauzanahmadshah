import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { notes } from '../data/notes';

export function GET(context: APIContext) {
  return rss({
    title: 'Faauzan Ahmad Shah — Notes & Insights',
    description:
      'Notes and insights on technology, entrepreneurship, business, product development, and learning.',
    site: context.site ?? 'https://fauzanshah.com',
    // Articles without a verified publication date are omitted from RSS, which requires dates.
    items: notes.filter((article) => article.isoDate).map((article) => ({
      title: article.title,
      pubDate: new Date(article.isoDate),
      description: article.description,
      link: `/notes/${article.slug}/`,
    })),
  });
}
