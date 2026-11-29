import rss from '@astrojs/rss';
import type {APIContext} from 'astro';
import {SITE_PROFILE} from '../data/site';
import {getSortedEssays} from '../lib/essays';

export async function GET(context: APIContext) {
  const essays = await getSortedEssays();

  return rss({
    title: SITE_PROFILE.blogName,
    description: SITE_PROFILE.blogTagline,
    site: context.site ?? `https://${SITE_PROFILE.domain}`,
    stylesheet: '/rss.xsl',
    customData: '<language>en</language>',
    items: essays.map((essay) => ({
      title: essay.data.title,
      description: essay.data.subtitle,
      pubDate: essay.data.date,
      link: `/blog/${essay.id}`,
      categories: [essay.data.topic],
    })),
  });
}
