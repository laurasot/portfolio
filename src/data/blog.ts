import { getCollection } from 'astro:content';

// Los borradores solo se ven con `npm run dev`.
export const getPosts = async () =>
  (await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

export const readingTime = (body = '') => `${Math.ceil(body.trim().split(/\s+/).length / 250)} min`;

export const formatDate = (d: Date) => d.toLocaleDateString('es-CL', { dateStyle: 'long', timeZone: 'UTC' });
