import { getCollection } from 'astro:content';

export const publishedPosts = await getCollection('blog', ({ data }) => !data.draft);
