import fs from 'node:fs';
import path from 'node:path';
import {Resvg} from '@resvg/resvg-js';
import satori, {type Font} from 'satori';
import {SITE_PROFILE} from '../data/site';

interface OgCardOptions {
  kicker: string;
  title: string;
  subtitle: string;
  footer: string;
}

let cachedFonts: Font[] | null = null;

function loadFonts(): Font[] {
  if (cachedFonts) return cachedFonts;

  const root = process.cwd();
  const readFont = (relPath: string) => fs.readFileSync(path.join(root, 'node_modules', relPath));

  cachedFonts = [
    {
      name: 'Plus Jakarta Sans',
      data: readFont('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff'),
      weight: 500,
      style: 'normal',
    },
    {
      name: 'Plus Jakarta Sans',
      data: readFont('@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff'),
      weight: 600,
      style: 'normal',
    },
    {
      name: 'DM Sans',
      data: readFont('@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff'),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'JetBrains Mono',
      data: readFont('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff'),
      weight: 400,
      style: 'normal',
    },
  ];

  return cachedFonts;
}

export async function renderOgPng(options: OgCardOptions): Promise<Uint8Array> {
  const tree = {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        backgroundColor: '#141418',
        padding: '40px',
        fontFamily: 'DM Sans',
      },
      children: {
        type: 'div',
        props: {
          style: {
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#18171c',
            border: '1px solid rgba(70, 67, 73, 0.65)',
            borderRadius: '12px',
            padding: '48px 56px',
          },
          children: [
            // Header bar
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '26px',
                  borderBottom: '1px solid rgba(70, 67, 73, 0.45)',
                },
                children: [
                  {
                    type: 'span',
                    props: {
                      style: {
                        fontFamily: 'Plus Jakarta Sans',
                        fontWeight: 500,
                        fontSize: '22px',
                        color: '#707587',
                      },
                      children: options.kicker,
                    },
                  },
                  {
                    type: 'span',
                    props: {
                      style: {
                        fontFamily: 'JetBrains Mono',
                        fontWeight: 400,
                        fontSize: '18px',
                        color: '#5a5c6b',
                      },
                      children: SITE_PROFILE.domain,
                    },
                  },
                ],
              },
            },
            // Center title + subtitle
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '22px',
                  paddingTop: '12px',
                  paddingBottom: '12px',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontFamily: 'Plus Jakarta Sans',
                        fontWeight: 600,
                        fontSize: '52px',
                        lineHeight: 1.18,
                        letterSpacing: '-0.025em',
                        color: '#d5d6db',
                      },
                      children: options.title,
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontFamily: 'DM Sans',
                        fontWeight: 400,
                        fontSize: '24px',
                        lineHeight: 1.48,
                        color: '#8c8b94',
                      },
                      children: options.subtitle,
                    },
                  },
                ],
              },
            },
            // Footer bar
            {
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(70, 67, 73, 0.45)',
                },
                children: [
                  {
                    type: 'span',
                    props: {
                      style: {
                        fontFamily: 'JetBrains Mono',
                        fontWeight: 400,
                        fontSize: '19px',
                        color: '#8c8b94',
                      },
                      children: options.footer,
                    },
                  },
                  {
                    type: 'span',
                    props: {
                      style: {
                        fontFamily: 'JetBrains Mono',
                        fontWeight: 400,
                        fontSize: '19px',
                        color: '#707587',
                      },
                      children: SITE_PROFILE.email,
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    },
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const svg = await satori(tree as any, {
    width: 1200,
    height: 630,
    fonts: loadFonts(),
  });

  const resvg = new Resvg(svg, {
    fitTo: {mode: 'width', value: 1200},
  });

  return resvg.render().asPng();
}
