import { getCollection } from 'astro:content';
import { loader } from 'fumadocs-core/source';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { docsRoute } from './shared';
import { i18n } from '@/lib/i18n';
import { getBlogUrl, type BlogAuthor } from '@/lib/blog';

export const source = loader(
  toFumadocsSource(await getCollection('docs'), await getCollection('meta')),
  {
    baseUrl: docsRoute,
    i18n,
  },
);

export const blogSource = loader(
  toFumadocsSource(await getCollection('blog')),
  {
    baseUrl: '/blog',
    i18n,
    url: (slugs) => getBlogUrl(slugs),
  },
);

export const blogAuthors: Record<string, BlogAuthor> = {
  nhy: {
    name: 'Nusantara Hack Youth',
  },
};
