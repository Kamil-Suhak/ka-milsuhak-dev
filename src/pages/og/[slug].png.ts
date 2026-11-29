import type {APIRoute} from 'astro';
import {SITE_PROFILE} from '../../data/site';
import {formatIsoDate, getSortedEssays, type EssayCollectionEntry} from '../../lib/essays';
import {renderOgPng} from '../../lib/og';

export async function getStaticPaths() {
  const essays = await getSortedEssays();
  return essays.map((essay) => ({
    params: {slug: essay.id},
    props: {essay},
  }));
}

export const GET: APIRoute = async ({props}) => {
  const essay = props.essay as EssayCollectionEntry;
  const dateLabel = formatIsoDate(essay.data.date);

  const png = await renderOgPng({
    kicker: SITE_PROFILE.blogName,
    title: essay.data.title,
    subtitle: essay.data.subtitle,
    footer: `${dateLabel} · ${essay.data.topic} · ${essay.data.readMinutes} min read`,
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
