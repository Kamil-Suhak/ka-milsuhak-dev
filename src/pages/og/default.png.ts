import type {APIRoute} from 'astro';
import {SITE_PROFILE} from '../../data/site';
import {renderOgPng} from '../../lib/og';

export const GET: APIRoute = async () => {
  const png = await renderOgPng({
    kicker: SITE_PROFILE.fullName.toLowerCase(),
    title: 'Building quiet software & exit code 0.5',
    subtitle: SITE_PROFILE.blogTagline,
    footer: 'projects · exit code 0.5 · me',
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
