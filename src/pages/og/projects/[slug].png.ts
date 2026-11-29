import type {APIRoute} from 'astro';
import {PROJECTS, type ProjectEntry} from '../../../data/projects';
import {renderOgPng} from '../../../lib/og';

export function getStaticPaths() {
  return PROJECTS.map((project) => ({
    params: {slug: project.slug},
    props: {project},
  }));
}

export const GET: APIRoute = async ({props}) => {
  const project = props.project as ProjectEntry;

  const png = await renderOgPng({
    kicker: 'projects · kamil suhak',
    title: project.name,
    subtitle: project.tagline,
    footer: `${project.year} · ${project.category} · ${project.status}`,
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
