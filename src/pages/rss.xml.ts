import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { publishedPosts } from '../lib/published-posts';

export async function GET(context: APIContext) {
  const sorted = publishedPosts.toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: 'aragornwang.com',
    description: 'Notes, research, and updates from Aragorn Wang.',
    site: context.site!,
    items: sorted.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: `/blog/${p.id}/`,
    })),
  });
}
