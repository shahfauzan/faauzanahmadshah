import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { notes } from '../data/notes';

export function GET(context: APIContext) {
  return rss({
    title: 'Faauzan Ahmad Shah — Notes & Insights',
    description:
      'Notes and insights on technology, entrepreneurship, business, product development, and learning.',
    site: context.site ?? 'https://fauzanshah.com',
    items: notes.map((article) => ({
      title: article.title,
      pubDate: new Date(article.isoDate),
      description: article.description,
      link: `/notes/${article.slug}/`,
    })),
  });
}
